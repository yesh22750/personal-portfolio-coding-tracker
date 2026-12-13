import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import toast from "react-hot-toast";
export default function Login() {
  const [email, setEmail] = useState(""),
    [password, setPassword] = useState(""),
    [busy, setBusy] = useState(false);
  const { signIn } = useAuth(),
    nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await signIn({ email, password });
      toast.success("Welcome back");
      nav("/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="min-h-[80vh] grid place-items-center px-5 py-16">
      <div className="card w-full max-w-md p-8">
        <p className="eyebrow">PRIVATE WORKSPACE</p>
        <h1 className="display text-3xl font-extrabold mt-2">Admin sign in</h1>
        <p className="text-sm muted mt-2 mb-7">
          Sign in to manage your portfolio and coding log.
        </p>
        <form onSubmit={submit} className="grid gap-4">
          <label className="text-xs font-bold">
            Email
            <input
              className="field mt-2"
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="text-xs font-bold">
            Password
            <input
              className="field mt-2"
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button className="btn-primary justify-center mt-2" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <Link to="/" className="block text-xs muted text-center mt-6">
          ← Back to portfolio
        </Link>
      </div>
    </div>
  );
}
