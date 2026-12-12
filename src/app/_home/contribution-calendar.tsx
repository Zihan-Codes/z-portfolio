"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import type { ContributionDay } from "@/lib/github";
import styles from "./contribution-calendar.module.css";

const daysPerWeek = 7;
const levels = [0, 1, 2, 3, 4];
const shortMonth = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const dateFormat = new Intl.DateTimeFormat("en", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function countLabel(count: number) {
  return `${count.toLocaleString("en")} ${count === 1 ? "contribution" : "contributions"}`;
}

function activityLevel(count: number) {
  if (count === 0) return 0;
  if (count < 3) return 1;
  if (count < 6) return 2;
  return count < 10 ? 3 : 4;
}

function describeDay({ date, contributionCount }: ContributionDay) {
  return `${dateFormat.format(new Date(date))} · ${countLabel(contributionCount)}`;
}

export function ContributionCalendar({ days }: { days: readonly ContributionDay[] }) {
  const [weekLimit, setWeekLimit] = useState(12);
  const [selectedDate, setSelectedDate] = useState<string>();
  const [hoveredDate, setHoveredDate] = useState<string>();
  const container = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialogTitle = useId();

  useEffect(() => {
    if (!container.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width;
      setWeekLimit(width >= 372 ? 24 : width >= 320 ? 16 : 12);
    });
    observer.observe(container.current);
    return () => observer.disconnect();
  }, []);

  const visibleDays = days.slice(-weekLimit * daysPerWeek);
  const weeks = Array.from({ length: weekLimit }, (_, index) =>
    visibleDays.slice(index * daysPerWeek, (index + 1) * daysPerWeek));
  const total = visibleDays.reduce((sum, day) => sum + day.contributionCount, 0);
  const activeIndex = visibleDays.findIndex(({ date }) => date === selectedDate);
  const focusedIndex = activeIndex === -1 ? visibleDays.length - 1 : activeIndex;
  const hoveredDay = visibleDays.find(({ date }) => date === hoveredDate);
  const activeDay = hoveredDay ?? visibleDays[focusedIndex];
  const monthLabels = weeks.map((week) => week.find(({ date }) => date.endsWith("-01"))?.date);
  if (!monthLabels[0] && monthLabels.findIndex(Boolean) >= 3) monthLabels[0] = visibleDays[0].date;

  function moveFocus(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const offsets: Record<string, number> = {
      ArrowLeft: -daysPerWeek, ArrowRight: daysPerWeek, ArrowUp: -1, ArrowDown: 1,
      Home: -index, End: visibleDays.length - 1 - index,
    };
    const offset = offsets[event.key];
    if (typeof offset !== "number") return;
    event.preventDefault();
    const nextIndex = Math.min(Math.max(index + offset, 0), visibleDays.length - 1);
    setHoveredDate(undefined);
    grid.current?.querySelectorAll("button")[nextIndex]?.focus();
  }

  return (
    <div ref={container} className={styles.calendar}>
      <p className={styles.summary}>
        <strong>{total.toLocaleString("en")}</strong>
        <span>{total === 1 ? "contribution" : "contributions"} in the latest {weekLimit} weeks</span>
      </p>
      <div className={styles.chart} style={{ "--weeks": weekLimit } as CSSProperties}>
        <div className={styles.months} aria-hidden="true">
          {monthLabels.map((date, index) => date && (
            <span key={date} data-end={index >= weekLimit - 2 || undefined} style={{ gridColumn: index + 1 }}>{shortMonth.format(new Date(date))}</span>
          ))}
        </div>
        <div
          ref={grid}
          className={styles.weeks}
          role="group"
          aria-label="Daily contributions. Use the arrow keys to browse dates."
          onPointerLeave={() => setHoveredDate(undefined)}
        >
          {weeks.map((week, weekIndex) => (
            <div className={styles.week} key={week[0].date}>
              {week.map((day, dayIndex) => {
                const index = weekIndex * daysPerWeek + dayIndex;
                return (
                  <button
                    key={day.date}
                    type="button"
                    className={styles.block}
                    data-level={activityLevel(day.contributionCount)}
                    data-date={day.date}
                    data-count={day.contributionCount}
                    tabIndex={index === focusedIndex ? 0 : -1}
                    aria-label={describeDay(day)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") setHoveredDate(day.date);
                    }}
                    onFocus={() => {
                      setHoveredDate(undefined);
                      setSelectedDate(day.date);
                    }}
                    onClick={() => setSelectedDate(day.date)}
                    onKeyDown={(event) => moveFocus(event, index)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <p className={styles.readout} aria-hidden="true">{describeDay(activeDay)}</p>
      <div className={styles.tools}>
        <div className={styles.legend} role="img" aria-label="Five activity levels, from zero to more contributions">
          <span>Less</span>
          {levels.map((level) => <span key={level} className={styles.swatch} data-level={level} />)}
          <span>More</span>
        </div>
        <button ref={trigger} type="button" className={styles.detailsButton} aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}>
          Daily details
        </button>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={dialogTitle} onClose={() => trigger.current?.focus()}>
        <header className={styles.dialogHeader}>
          <h3 id={dialogTitle}>Daily GitHub contributions</h3>
          <form method="dialog">
            <button type="submit" className={buttonVariants({ variant: "ghost", size: "icon" })} aria-label="Close contribution details">
              <X aria-hidden="true" />
            </button>
          </form>
        </header>
        <p className={styles.dialogPeriod}>{countLabel(total)} in the latest {weekLimit} weeks</p>
        <ul className={styles.days} role="list">
          {[...visibleDays].reverse().map(({ date, contributionCount }) => (
            <li key={date}>
              <time dateTime={date}>{dateFormat.format(new Date(date))}</time>
              <span>{countLabel(contributionCount)}</span>
            </li>
          ))}
        </ul>
      </dialog>
    </div>
  );
}
