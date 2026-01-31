import { intervalToDuration } from "date-fns";

export function getGoalDuration(startDate: Date) {

  const now = new Date();

  const d = intervalToDuration({
    start: startDate,
    end: now
  });

  return {
    years: d.years ?? 0,
    months: d.months ?? 0,
    days: d.days ?? 0
  };
}
