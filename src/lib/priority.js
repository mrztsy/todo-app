export const PRIORITY_META = {
  high: { label: "Tinggi", color: "var(--color-rust)" },
  medium: { label: "Sedang", color: "var(--color-brass)" },
  low: { label: "Rendah", color: "var(--color-sage)" },
};

export function formatDueDate(dueDate) {
  if (!dueDate) return null;
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return dueDate;
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" });
}
