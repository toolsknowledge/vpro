import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { errMsg } from "../api";

const empty = { title: "", description: "", duration: "", price: 0 };

export default function Courses() {
  const nav = useNavigate();
  const [list, setList] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const { data } = await api.get("/courses");
      setList(data);
    } catch (e) {
      setError(errMsg(e));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => { load(); }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    nav("/login");
  };

  const startAdd = () => { setForm(empty); setEditId(null); setError(""); setOpen(true); };
  const startEdit = (c) => {
    setForm({ title: c.title, description: c.description, duration: c.duration, price: c.price });
    setEditId(c.id); setError(""); setOpen(true);
  };

  const save = async (e) => {
    e.preventDefault();
    setError("");
    const body = { ...form, price: Number(form.price) || 0 };
    try {
      if (editId) await api.put(`/courses/${editId}`, body);
      else await api.post("/courses", body);
      setOpen(false);
      load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  const remove = async (id) => {
    if (!confirm("Delete this course?")) return;
    try {
      await api.delete(`/courses/${id}`);
      load();
    } catch (err) {
      setError(errMsg(err));
    }
  };

  return (
    <>
      <header className="nav">
        <strong>📚 Courses</strong>
        <div className="nav-right">
          <span className="muted hide-sm">{localStorage.getItem("username")}</span>
          <button className="btn" onClick={logout}>Logout</button>
        </div>
      </header>

      <main className="container">
        <div className="toolbar">
          <h1>All courses <span className="badge">{list.length}</span></h1>
          <button className="btn primary" onClick={startAdd}>+ Add course</button>
        </div>

        {error && !open && <div className="alert">{error}</div>}
        {loading ? <p className="muted">Loading…</p> : list.length === 0 ? (
          <div className="card empty">No courses yet. Add your first one!</div>
        ) : (
          <div className="grid">
            {list.map((c) => (
              <article className="card course" key={c.id}>
                <h3>{c.title}</h3>
                <p className="muted desc">{c.description || "No description"}</p>
                <div className="meta">
                  <span>⏱ {c.duration || "—"}</span>
                  <span className="price">${c.price}</span>
                </div>
                <div className="actions">
                  <button className="btn" onClick={() => startEdit(c)}>Edit</button>
                  <button className="btn danger" onClick={() => remove(c.id)}>Delete</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <form className="card modal" onClick={(e) => e.stopPropagation()} onSubmit={save}>
            <h2>{editId ? "Edit course" : "Add course"}</h2>
            {error && <div className="alert">{error}</div>}
            <label>Title
              <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required autoFocus />
            </label>
            <label>Description
              <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
            </label>
            <div className="row">
              <label>Duration
                <input placeholder="e.g. 6 weeks" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
              </label>
              <label>Price ($)
                <input type="number" min="0" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
              </label>
            </div>
            <div className="actions end">
              <button type="button" className="btn" onClick={() => setOpen(false)}>Cancel</button>
              <button className="btn primary">{editId ? "Update" : "Create"}</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
