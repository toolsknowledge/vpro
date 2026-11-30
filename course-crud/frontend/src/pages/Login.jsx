import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { errMsg } from "../api";

export default function Login() {
  const nav = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/login", form);
      localStorage.setItem("token", data.access_token);
      localStorage.setItem("username", form.username);
      nav("/");
    } catch (err) {
      setError(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card auth" onSubmit={submit}>
        <h1>Welcome back</h1>
        <p className="muted">Log in to manage your courses</p>
        {error && <div className="alert">{error}</div>}
        <label>Username
          <input value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} required autoFocus />
        </label>
        <label>Password
          <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </label>
        <button className="btn primary" disabled={busy}>{busy ? "Logging in…" : "Login"}</button>
        <p className="muted center">No account? <Link to="/register">Register</Link></p>
      </form>
    </div>
  );
}
