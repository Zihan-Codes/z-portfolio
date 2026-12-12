import { ArrowUpRight } from "lucide-react";
import { getGitHubCalendar } from "@/lib/github";
import styles from "./home.module.css";

export async function GitHubActivity({ verifiedProfile }: { verifiedProfile?: string }) {
  const login = verifiedProfile?.match(/^https:\/\/github\.com\/([a-z\d-]+)\/?$/i)?.[1] ?? process.env.GITHUB_USERNAME?.trim();
  const validLogin = login && /^[a-z\d](?:[a-z\d-]{0,38})$/i.test(login) ? login : undefined;
  const profile = validLogin ? `https://github.com/${validLogin}` : verifiedProfile;
  const calendar = validLogin && process.env.GITHUB_TOKEN ? await getGitHubCalendar(validLogin) : undefined;

  return (
    <>
      {calendar ? (
        <figure className={styles.githubCalendar}>
          <div className={styles.githubWeeks} aria-hidden="true">
            {calendar.weeks.map(({ contributionDays }, index) => (
              <div key={contributionDays[0]?.date ?? index}>
                {contributionDays.map(({ date, contributionCount, weekday }) => (
                  <span key={date} style={{ gridRow: weekday + 1 }}
                    data-level={contributionCount === 0 ? 0 : contributionCount < 3 ? 1 : contributionCount < 7 ? 2 : 3}
                    title={`${date}: ${contributionCount} contributions`} />
                ))}
              </div>
            ))}
          </div>
          <figcaption>{calendar.totalContributions.toLocaleString("en")} {calendar.totalContributions === 1 ? "contribution" : "contributions"} over the past 12 weeks</figcaption>
          <details className={styles.githubDetails}>
            <summary>Daily contribution counts</summary>
            <div tabIndex={0} role="region" aria-label="Daily GitHub contribution counts">
              <ul role="list">
                {calendar.weeks.flatMap(({ contributionDays }) => contributionDays).map(({ date, contributionCount }) => (
                  <li key={date}><time dateTime={date}>{date}</time> <span>{contributionCount}</span></li>
                ))}
              </ul>
            </div>
          </details>
        </figure>
      ) : (
        <p className={styles.muted}>
          {profile ? "GitHub activity is currently unavailable." : "Activity preview pending a verified GitHub profile."}
        </p>
      )}
      {profile && (
        <a className={styles.textLink} href={profile}>
          View GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      )}
    </>
  );
}
