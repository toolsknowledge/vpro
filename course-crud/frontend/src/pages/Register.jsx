import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errMsg } from "../api";

export default function Register() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api.post("/register", form);
      nav("/login");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card auth" onSubmit={submit}>
        <h1>Create account</h1>
        <p className="muted">Register to get started</p>
        {error && <div className="alert">{error}</div>}
        <label>Username (min 3 chars)
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required minLength={3} autoFocus />
        </label>
        <label>Password (min 4 chars)
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={4} />
        </label>
        <button className="btn primary" disabled={busy}>{busy ? "Creating…" : "Register"}</button>
        <p className="muted center">Have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
