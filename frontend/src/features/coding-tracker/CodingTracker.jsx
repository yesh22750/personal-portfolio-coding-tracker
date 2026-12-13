import { useState } from "react";
import { Icon } from "@iconify/react";
import Modal from "../../components/common/Modal";
import EmptyState from "../../components/common/EmptyState";
import ProblemForm from "./ProblemForm";
import ProblemCard from "./ProblemCard";
import DifficultyStats from "./DifficultyStats";
import TopicProgress from "./TopicProgress";
import CodingCalendar from "./CodingCalendar";
import StreakTracker from "./StreakTracker";
import WeeklyProgress from "./WeeklyProgress";
import useCoding from "../../hooks/useCoding";
import { getStats } from "../../utils/calculations";
import { CODEKATA_STATS } from "../../utils/constants";
import {
  createProblem,
  updateProblem,
  removeProblem,
} from "../../services/codingService";
import toast from "react-hot-toast";

export default function CodingTracker() {
  const { problems, setProblems, refresh } = useCoding();

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState("");

  const stats = getStats(problems);

  const completionRate =
    CODEKATA_STATS.completionRate ??
    ((CODEKATA_STATS.completed / CODEKATA_STATS.total) * 100).toFixed(1);

  const closeModal = () => {
    setOpen(false);
    setEditing(null);
  };

  const save = async (data) => {
    try {
      if (editing) {
        await updateProblem(editing._id, data);

        setProblems((p) =>
          p.map((x) => (x._id === editing._id ? { ...x, ...data } : x)),
        );

        toast.success("Problem updated");
      } else {
        const r = await createProblem(data);

        setProblems((p) => [r.problem || r, ...p]);

        toast.success("Problem logged");
      }

      closeModal();
      refresh();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not save the problem.",
      );
    }
  };

  const del = async (item) => {
    if (!confirm(`Delete “${item.title}”?`)) return;

    try {
      await removeProblem(item._id);

      setProblems((p) => p.filter((x) => x._id !== item._id));

      toast.success("Problem removed");
    } catch {
      toast.error("Could not delete the problem.");
    }
  };

  const filtered = problems.filter((x) =>
    `${x.title} ${x.topic} ${x.platform}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  return (
    <div className="space-y-7 fade-up">
      {/* Header */}
      <div className="flex flex-wrap justify-between gap-4">
        <div>
          <p className="eyebrow">PRACTICE LOG</p>

          <h1 className="display text-3xl font-extrabold mt-2">DSA tracker</h1>

          <p className="text-sm muted mt-2">
            Track what you solve, where you solve it and what you learn.
          </p>
        </div>

        <button
          className="btn-primary h-fit"
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
        >
          <Icon icon="solar:add-circle-linear" />
          Log a problem
        </button>
      </div>

      {/* CodeKata achievement */}
      <section className="card p-6 relative overflow-hidden">
        <div className="absolute -right-5 -top-8 opacity-[0.06] pointer-events-none">
          <Icon icon="solar:cup-star-bold" className="text-[150px]" />
        </div>

        <div className="relative">
          <div className="flex flex-wrap justify-between items-start gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Icon
                  icon="solar:verified-check-bold"
                  className="text-xl text-[#176b49]"
                />

                <p className="eyebrow">CODEKATA ACHIEVEMENT</p>
              </div>

              <h2 className="display text-2xl font-extrabold mt-3">
                Your coding progress
              </h2>

              <p className="text-sm muted mt-1">
                Imported from your CodeKata completion report.
              </p>
            </div>

            <span className="pill">Java · CodeKata</span>
          </div>

          <div className="grid sm:grid-cols-3 gap-5 mt-7">
            <div>
              <p className="text-xs muted">Problems solved</p>
              <p className="stat-number">{CODEKATA_STATS.completed}</p>
            </div>

            <div>
              <p className="text-xs muted">Numbered entries</p>
              <p className="stat-number">{CODEKATA_STATS.total}</p>
            </div>

            <div>
              <p className="text-xs muted">Completion rate</p>
              <p className="stat-number text-[#176b49]">{completionRate}%</p>
            </div>
          </div>

          <div className="mt-6">
            <div className="flex justify-between text-xs muted mb-2">
              <span>CodeKata completion</span>
              <span>
                {CODEKATA_STATS.completed} / {CODEKATA_STATS.total}
              </span>
            </div>

            <div className="h-3 rounded-full bg-[#e5eee7] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${completionRate}%`,
                  background: "linear-gradient(90deg, #176b49, #65a982)",
                }}
              />
            </div>
          </div>

          <p className="text-xs muted mt-4">
            Highest problem number: #{CODEKATA_STATS.highestProblemNumber}
          </p>
        </div>
      </section>

      {/* Live problem statistics */}
      <div className="grid md:grid-cols-4 gap-4">
        <div className="card p-5">
          <p className="text-xs muted">Total logged</p>
          <p className="stat-number">{stats.total}</p>
        </div>

        <div className="md:col-span-2 card p-5">
          <p className="text-xs muted mb-3">Difficulty breakdown</p>
          <DifficultyStats stats={stats} />
        </div>

        <StreakTracker items={problems} />
      </div>

      {/* Problem list and progress */}
      <div className="grid xl:grid-cols-[1.3fr_.7fr] gap-5">
        <div className="space-y-3">
          <input
            className="field"
            placeholder="Search title, topic or platform…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {filtered.length ? (
            filtered.map((x) => (
              <ProblemCard
                key={x._id}
                item={x}
                onEdit={(item) => {
                  setEditing(item);
                  setOpen(true);
                }}
                onDelete={del}
              />
            ))
          ) : (
            <div className="card">
              <EmptyState
                title="No matching problems"
                text="Try another search or log your first problem."
              />
            </div>
          )}
        </div>

        <div className="space-y-5">
          <WeeklyProgress items={problems} />

          <div className="card p-6">
            <h3 className="font-bold mb-5">Topic progress</h3>

            <TopicProgress items={problems} />
          </div>
        </div>
      </div>

      {/* Coding calendar */}
      <CodingCalendar items={problems} />

      {/* Add / edit modal */}
      <Modal
        open={open}
        onClose={closeModal}
        title={editing ? "Edit problem" : "Log a DSA problem"}
      >
        <ProblemForm
          initial={editing || {}}
          onSubmit={save}
          onCancel={closeModal}
        />
      </Modal>
    </div>
  );
}
