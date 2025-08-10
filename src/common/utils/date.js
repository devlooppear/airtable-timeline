export const parseDate = (d) => new Date(d + "T00:00:00");

export const getDateRange = (items) => {
  const starts = items.map((i) => parseDate(i.start));
  const ends = items.map((i) => parseDate(i.end));
  const minDate = new Date(Math.min(...starts));
  const maxDate = new Date(Math.max(...ends));
  return [minDate, maxDate];
};

export const daysBetween = (start, end) =>
  Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

export const getPositionPercent = (date, timelineStart, timelineDurationDays) => {
  const dayDiff = daysBetween(timelineStart, date) - 1;
  return (dayDiff / timelineDurationDays) * 100;
};

export const generateMonthlyTicks = (startDate, endDate) => {
  const ticks = [];
  let current = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
  const end = new Date(endDate.getFullYear(), endDate.getMonth(), 1);
  while (current <= end) {
    ticks.push(new Date(current));
    current.setMonth(current.getMonth() + 1);
  }
  return ticks;
};
