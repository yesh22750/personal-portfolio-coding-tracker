import { useState } from "react";
export default function ProblemForm({ initial = {}, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    title: initial.title || "",
    platform: initial.platform || "LeetCode",
    topic: initial.topic || "",
    difficulty: initial.difficulty || "Easy",
    problemUrl: initial.problemUrl || "",
    solutionUrl: initial.solutionUrl || "",
    status: initial.status || "Solved",
    notes: initial.notes || "",
  });
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  return (
    <form
      className="grid md:grid-cols-2 gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <input
        className="field md:col-span-2"
        name="title"
        placeholder="Problem title"
        value={form.title}
        onChange={change}
        required
      />
      <select
        className="field"
        name="platform"
        value={form.platform}
        onChange={change}
      >
        <option>LeetCode</option>
        <option>GeeksforGeeks</option>
        <option>HackerRank</option>
        <option>Codeforces</option>
        <option>Other</option>
      </select>
      <input
        className="field"
        name="topic"
        placeholder="Topic (Arrays, DP…)"
        value={form.topic}
        onChange={change}
        required
      />
      <select
        className="field"
        name="difficulty"
        value={form.difficulty}
        onChange={change}
      >
        <option>Easy</option>
        <option>Medium</option>
        <option>Hard</option>
      </select>
      <select
        className="field"
        name="status"
        value={form.status}
        onChange={change}
      >
        <option>Solved</option>
        <option>Attempted</option>
        <option>Review</option>
      </select>
      <input
        className="field md:col-span-2"
        name="problemUrl"
        placeholder="Problem URL (optional)"
        value={form.problemUrl}
        onChange={change}
      />
      <input
        className="field md:col-span-2"
        name="solutionUrl"
        placeholder="Solution URL (optional)"
        value={form.solutionUrl}
        onChange={change}
      />
      <textarea
        className="field md:col-span-2"
        name="notes"
        placeholder="Notes / approach"
        value={form.notes}
        onChange={change}
      />
      <div className="md:col-span-2 flex gap-2 justify-end">
        <button type="button" className="btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn-primary">Save problem</button>
      </div>
    </form>
  );
}
