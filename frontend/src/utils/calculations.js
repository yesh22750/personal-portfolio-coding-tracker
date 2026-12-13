export const getStats = (items = []) => ({
  total: items.length,
  easy: items.filter((x) => x.difficulty === "Easy").length,
  medium: items.filter((x) => x.difficulty === "Medium").length,
  hard: items.filter((x) => x.difficulty === "Hard").length,
});
export const getStreak = (items = []) => {
  const days = new Set(
    items
      .filter((x) => x.status === "Solved")
      .map((x) => new Date(x.solvedAt || x.createdAt).toDateString()),
  );
  let d = new Date(),
    n = 0;
  if (!days.has(d.toDateString())) d.setDate(d.getDate() - 1);
  while (days.has(d.toDateString())) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
};
