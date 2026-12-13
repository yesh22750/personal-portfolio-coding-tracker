import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import usePortfolio from "../../hooks/usePortfolio";

export default function ManageSkills() {
  const { skills, setSkills, refreshSkills } = usePortfolio();
  const [value, setValue] = useState("");
  const [category, setCategory] = useState("General");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    refreshSkills();
  }, [refreshSkills]);

  const add = async (e) => {
    e.preventDefault();
    if (!value.trim() || saving) return;
    setSaving(true);
    try {
      const { data } = await api.post("/skills", {
        name: value.trim(),
        category,
      });
      setSkills((current) => [
        ...current.filter((s) => s._id !== data.skill._id),
        data.skill,
      ]);
      setValue("");
      toast.success("Skill added and published to your portfolio");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Could not add skill. Check your admin login and API connection.",
      );
    } finally {
      setSaving(false);
    }
  };

  const del = async (id) => {
    try {
      await api.delete(`/skills/${id}`);
      setSkills((current) => current.filter((skill) => skill._id !== id));
      toast.success("Skill removed from your portfolio");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not remove skill");
    }
  };

  return (
    <div>
      <h1 className="display text-3xl font-extrabold mb-6">Manage skills</h1>
      <form className="card p-5 flex flex-col md:flex-row gap-3" onSubmit={add}>
        <input
          className="field"
          placeholder="Add a skill (e.g. Java)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <select
          className="field md:max-w-52"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {[
            "General",
            "Frontend",
            "Backend",
            "Programming Languages",
            "Database & Tools",
            "Other",
          ].map((x) => (
            <option key={x}>{x}</option>
          ))}
        </select>
        <button className="btn-primary" disabled={saving}>
          {saving ? "Adding…" : "Add skill"}
        </button>
      </form>
      <div className="flex flex-wrap gap-3 mt-6">
        {skills.map((skill) => (
          <button
            type="button"
            key={skill._id}
            onClick={() => del(skill._id)}
            className="pill"
            title="Remove skill"
          >
            {skill.name} ×
          </button>
        ))}
      </div>
      {!skills.length && (
        <p className="mt-5 text-sm text-[#77716B]">
          No skills have been added yet.
        </p>
      )}
    </div>
  );
}
