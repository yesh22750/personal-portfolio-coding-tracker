export function summarizeProblems(problems = []) {
  return problems.reduce(
    (a, p) => {
      a.total++;
      a[p.difficulty.toLowerCase()]++;
      return a;
    },
    { total: 0, easy: 0, medium: 0, hard: 0 },
  );
}
