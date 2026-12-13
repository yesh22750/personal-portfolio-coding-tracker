import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
export default function ContentManager({ title, endpoint, fields }) {
  const [items, setItems] = useState([]),
    [form, setForm] = useState({}),
    [editing, setEditing] = useState(null),
    [busy, setBusy] = useState(false);
  const load = () =>
    api
      .get(`/content/${endpoint}`)
      .then((r) => setItems(r.data.items || []))
      .catch(() => {});
  useEffect(() => {
    load();
  }, [endpoint]);
  const reset = () => {
    setForm({});
    setEditing(null);
  };
  const save = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const data = { ...form };
      const r = editing
        ? await api.put(`/content/${endpoint}/${editing}`, data)
        : await api.post(`/content/${endpoint}`, data);
      setItems((a) =>
        editing
          ? a.map((x) => (x._id === editing ? r.data.item : x))
          : [r.data.item, ...a],
      );
      reset();
      toast.success("Saved");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Could not save. Check API connection.",
      );
    } finally {
      setBusy(false);
    }
  };
  const del = async (id) => {
    if (!confirm("Delete this record?")) return;
    try {
      await api.delete(`/content/${endpoint}/${id}`);
      setItems((a) => a.filter((x) => x._id !== id));
      toast.success("Deleted");
    } catch {
      toast.error("Could not delete");
    }
  };
  return (
    <div className="space-y-5">
      <div>
        <p className="eyebrow">PORTFOLIO CONTENT</p>
        <h1 className="display text-3xl font-extrabold mt-2">{title}</h1>
      </div>
      <form onSubmit={save} className="card p-6 grid md:grid-cols-2 gap-3">
        {fields.map((f) => (
          <label key={f.name} className="text-xs font-semibold">
            {f.label}
            {f.type === "textarea" ? (
              <textarea
                className="field mt-2 min-h-24"
                required={f.required}
                value={form[f.name] || ""}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
              />
            ) : (
              <input
                className="field mt-2"
                type={f.type || "text"}
                required={f.required}
                value={form[f.name] || ""}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
              />
            )}
          </label>
        ))}
        <div className="md:col-span-2 flex gap-2">
          <button disabled={busy} className="btn-primary">
            {editing ? "Update" : "Add record"}
          </button>
          {editing && (
            <button type="button" className="btn-secondary" onClick={reset}>
              Cancel
            </button>
          )}
        </div>
      </form>
      <div className="space-y-3">
        {items.map((item) => (
          <div
            className="card p-4 flex justify-between gap-3 items-center"
            key={item._id}
          >
            <div>
              <b className="text-sm">
                {item.title ||
                  item.role ||
                  item.qualification ||
                  item.institution}
              </b>
              <p className="text-xs muted mt-1">
                {item.issuer ||
                  item.company ||
                  item.institution ||
                  item.field ||
                  ""}
              </p>
            </div>
            <div className="flex gap-2">
              <button
                className="btn-secondary"
                onClick={() => {
                  setEditing(item._id);
                  setForm(
                    Object.fromEntries(
                      fields.map((f) => [f.name, item[f.name] || ""]),
                    ),
                  );
                }}
              >
                Edit
              </button>
              <button className="btn-secondary" onClick={() => del(item._id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
