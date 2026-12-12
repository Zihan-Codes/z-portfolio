import "server-only";
import { cacheLife, unstable_cache } from "next/cache";

export type ContributionDay = { date: string; contributionCount: number; weekday: number };
type Calendar = { totalContributions: number; weeks: { contributionDays: ContributionDay[] }[] };
type ProviderDay = { date: unknown; count: unknown };
type CalendarWindow = { from: Date; to: Date };

const dayMs = 86_400_000;
const calendarDays = 24 * 7;
const maxCachedAge = 7 * dayMs;

const calendarQuery = `
  query PortfolioContributions($login: String!, $from: DateTime!, $to: DateTime!) {
    viewer { login }
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          weeks { contributionDays { date contributionCount } }
        }
      }
    }
  }
`;

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function normalizeCalendar(rows: readonly ProviderDay[], { from }: CalendarWindow): Calendar | undefined {
  const days = Array.from({ length: calendarDays }, (_, index) => new Date(from.getTime() + index * dayMs));
  const expected = new Set(days.map(dateKey));
  const counts = new Map<string, number>();

  for (const { date, count } of rows) {
    if (typeof date !== "string" || !expected.has(date)) continue;
    if (counts.has(date) || typeof count !== "number" || !Number.isSafeInteger(count) || count < 0) return undefined;
    counts.set(date, count);
  }

  if (counts.size !== calendarDays) return undefined;

  const weeks: Calendar["weeks"] = [];
  let totalContributions = 0;
  for (const day of days) {
    const date = dateKey(day);
    const weekday = day.getUTCDay();
    const contributionCount = counts.get(date)!;
    if (weeks.length === 0 || weekday === 0) weeks.push({ contributionDays: [] });
    weeks[weeks.length - 1].contributionDays.push({ date, contributionCount, weekday });
    totalContributions += contributionCount;
  }

  return Number.isSafeInteger(totalContributions) ? { totalContributions, weeks } : undefined;
}

async function requestGraphQL(login: string, token: string, window: CalendarWindow) {
  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        query: calendarQuery,
        variables: { login, from: window.from.toISOString(), to: window.to.toISOString() },
      }),
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) return undefined;

    const { data, errors } = await response.json() as {
      data?: {
        viewer?: { login?: string };
        user?: {
          contributionsCollection?: {
            contributionCalendar?: { weeks?: { contributionDays: { date: unknown; contributionCount: unknown }[] }[] };
          };
        };
      };
      errors?: unknown[];
    };
    const weeks = data?.user?.contributionsCollection?.contributionCalendar?.weeks;
    if (errors?.length || !Array.isArray(weeks) || !weeks.every(({ contributionDays }) => Array.isArray(contributionDays))) {
      return undefined;
    }

    const calendar = normalizeCalendar(weeks.flatMap(({ contributionDays }) =>
      contributionDays.map(({ date, contributionCount }) => ({ date, count: contributionCount }))), window);
    if (!calendar) return undefined;

    // Only an explicitly unscoped classic token belonging to a separate viewer can stand alone.
    const viewer = data?.viewer?.login;
    const publicOnly = token.startsWith("ghp_") && response.headers.get("x-oauth-scopes") === "" &&
      typeof viewer === "string" && viewer.length > 0 && viewer.toLowerCase() !== login.toLowerCase();

    return { calendar, publicOnly };
  } catch {
    return undefined;
  }
}

async function requestPublicCalendar(login: string, window: CalendarWindow) {
  try {
    const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(login)}?y=last`, {
      headers: { Accept: "application/json" },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) return undefined;
    const { contributions } = await response.json() as { contributions?: ProviderDay[] };
    return Array.isArray(contributions) ? normalizeCalendar(contributions, window) : undefined;
  } catch {
    return undefined;
  }
}

const fetchLastGoodCalendar = unstable_cache(async (login: string) => {
  const to = new Date();
  const from = new Date(to);
  from.setUTCHours(0, 0, 0, 0);
  from.setUTCDate(from.getUTCDate() - (calendarDays - 1));
  const window = { from, to };
  const token = process.env.GITHUB_TOKEN?.trim();
  const official = token ? await requestGraphQL(login, token, window) : undefined;

  let calendar = official?.publicOnly ? official.calendar : undefined;
  if (!calendar) {
    const publicCalendar = await requestPublicCalendar(login, window);
    // A credential with private or unknown access must agree with the anonymous view day by day.
    calendar = official && publicCalendar && JSON.stringify(official.calendar) === JSON.stringify(publicCalendar)
      ? official.calendar
      : publicCalendar;
  }

  // A failed revalidation must leave the previous successful Data Cache entry intact.
  if (!calendar) throw new Error("GitHub contribution providers are unavailable");
  return { calendar, fetchedAt: to.getTime() };
}, ["github-public-calendar-24-weeks"], { revalidate: 3600 });

export async function getGitHubCalendar(login: string) {
  "use cache";

  try {
    const { calendar, fetchedAt } = await fetchLastGoodCalendar(login);
    if (Date.now() - fetchedAt < maxCachedAge) {
      cacheLife({ stale: 300, revalidate: 900, expire: 3600 });
      return calendar;
    }
  } catch {
    // A cold cache with no usable provider has no calendar to display.
  }

  cacheLife("minutes");
  return undefined;
}
