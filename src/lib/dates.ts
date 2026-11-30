const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/**
 * "2026-11-30" -> "Nov 2026". Parsed by hand, not with Date or Intl, so the
 * prerendered HTML, the client render, and the CV always agree.
 */
export function monthYear(isoDate: string): string {
  const [year, month] = isoDate.split("-");
  const name = months[Number(month) - 1];
  if (!year || !name) {
    throw new Error(`Expected an ISO date (YYYY-MM-DD), got "${isoDate}".`);
  }
  return `${name} ${year}`;
}
