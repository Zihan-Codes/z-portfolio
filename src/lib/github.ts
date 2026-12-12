import "server-only";
import { cacheLife } from "next/cache";

type Day = { date: string; contributionCount: number; weekday: number };
type Calendar = { totalContributions: number; weeks: { contributionDays: Day[] }[] };

const calendarQuery = `
  query PortfolioContributions($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks { contributionDays { date contributionCount weekday } }
        }
      }
    }
  }
`;

async function requestCalendar(login: string, token: string) {
  try {
    const to = new Date();
    const from = new Date(to);
    from.setUTCHours(0, 0, 0, 0);
    from.setUTCDate(from.getUTCDate() - 83);

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ query: calendarQuery, variables: { login, from: from.toISOString(), to: to.toISOString() } }),
      signal: AbortSignal.timeout(4500),
    });

    if (!response.ok) return undefined;

    const { data, errors } = await response.json() as {
      data?: { user?: { contributionsCollection?: { contributionCalendar?: Calendar } } };
      errors?: unknown[];
    };
    const calendar = data?.user?.contributionsCollection?.contributionCalendar;
    if (errors?.length || !Array.isArray(calendar?.weeks) || !Number.isInteger(calendar.totalContributions)) return undefined;
    if (!calendar.weeks.every(({ contributionDays }) => Array.isArray(contributionDays) &&
      contributionDays.every(({ date, contributionCount, weekday }) =>
        /^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isInteger(contributionCount) && contributionCount >= 0 &&
        Number.isInteger(weekday) && weekday >= 0 && weekday <= 6,
      ),
    )) return undefined;
    return calendar;
  } catch {
    return undefined;
  }
}

export async function getGitHubCalendar(login: string) {
  "use cache";

  const token = process.env.GITHUB_TOKEN;
  const calendar = token ? await requestCalendar(login, token) : undefined;
  if (calendar) cacheLife("hours");
  else cacheLife("minutes");
  return calendar;
}
