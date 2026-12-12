import { ArrowUpRight } from "lucide-react";
import { githubProfile, githubUsername } from "@/content/socials";
import { getGitHubCalendar } from "@/lib/github";
import { ContributionCalendar } from "./contribution-calendar";
import styles from "./home.module.css";

export async function GitHubActivity() {
  const calendar = await getGitHubCalendar(githubUsername);

  return (
    <>
      {calendar ? (
        <ContributionCalendar days={calendar.weeks.flatMap(({ contributionDays }) => contributionDays)} />
      ) : (
        <p className={styles.muted}>GitHub activity is currently unavailable.</p>
      )}
      <a className={styles.textLink} href={githubProfile}>
        View GitHub profile <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </>
  );
}
