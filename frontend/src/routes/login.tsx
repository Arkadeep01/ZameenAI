import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "../auth/AuthProvider";
import { ROLE_HOME, type CanonicalRole } from "../auth/permissions";

const DEMO_USERS: Array<{
  username: string;
  role: CanonicalRole;
  label: string;
  description: string;
}> = [
  {
    username: "admin",
    role: "system_admin",
    label: "System Administrator",
    description: "Platform-wide configuration and management",
  },
  {
    username: "pia",
    role: "pia",
    label: "Project Implementing Agency",
    description: "NHAI, Railways, and other project agencies",
  },
  {
    username: "field",
    role: "field_officer",
    label: "Field Officer (Patwari/Surveyor)",
    description: "Field data collection and verification",
  },
  {
    username: "validator",
    role: "desk_validator",
    label: "Desk Validator / LAO",
    description: "Human-in-the-loop validation",
  },
  {
    username: "approver",
    role: "approver",
    label: "Approver (CALA / District Magistrate)",
    description: "Legal approval and compensation authorization",
  },
  {
    username: "executive",
    role: "executive",
    label: "Executive / Decision Maker",
    description: "State Secretary, Ministry officials",
  },
  {
    username: "citizen",
    role: "citizen",
    label: "Citizen / Landowner",
    description: "Read-only public view with OTP authentication",
  },
];

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const { login, user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (user) {
    throw redirect({ to: ROLE_HOME[user.role] ?? "/" });
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password.trim()) {
      setError("Please enter both username and password.");
      return;
    }

    setIsSubmitting(true);
    try {
      const me = await login(username.trim(), password);
      const destination = ROLE_HOME[me.role] ?? "/";
      navigate({ to: destination });
    } catch (err) {
      setIsSubmitting(false);
      setError(
        err instanceof Error ? err.message : "Sign in failed. Invalid username or password."
      );
    }
  };

  const fillCredentials = (u: string, p: string) => {
    setUsername(u);
    setPassword(p);
    setError(null);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-2xl">
        {/* Branding */}
        <div className="mx-auto mt-12 mb-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="h-10 w-10 rounded-lg bg-blue-950 flex items-center justify-center">
              <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5zM8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5z" />
              </svg>
            </div>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                <span className="text-blue-950">Zameen</span><span className="text-blue-600">AI</span>
              </h1>
              <p className="text-sm text-slate-600">
                National Intelligent Land Acquisition &amp; Land Records Management System
              </p>
            </div>
          </div>
          <h2 className="text-xl font-semibold text-slate-800">Sign in to ZameenAI</h2>
          <p className="mt-1 text-sm text-slate-500">
            Access your role portal with demo credentials
          </p>
        </div>

        {/* Login Form */}
        <div className="mx-auto mt-8 mb-12 max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          {error && (
            <div className="mb-6 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 border border-red-200">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-slate-700 mb-1.5">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. pia, admin, citizen"
                disabled={isSubmitting || authLoading}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1.5">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                disabled={isSubmitting || authLoading}
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 px-3 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100 disabled:bg-slate-50"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting || authLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 py-3 text-sm font-semibold text-white transition hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting || authLoading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 2 5.373 2 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Signing in…
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-medium text-slate-400">Or use demo credentials</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          {/* Demo credentials cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {DEMO_USERS.map((demo) => {
              const destination = ROLE_HOME[demo.role];
              return (
                <button
                  key={demo.username}
                  type="button"
                  onClick={() => fillCredentials(demo.username, "shared-dev-password")}
                  className="flex flex-col items-start gap-2 rounded-lg border border-slate-200 bg-slate-50 p-3 text-left hover:bg-slate-100 hover:border-blue-200 transition-colors"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-900 text-sm">{demo.username}</span>
                    <span className="text-xs font-medium text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
                      {demo.role}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-tight">{demo.label}</p>
                  <p className="text-[10px] text-slate-400 leading-tight">{demo.description}</p>
                  <p className="mt-1 text-xs font-mono text-emerald-600">
                    → {destination}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-xs text-center text-slate-500">
            Demo environment — all users share the same dev password configured via
            <code className="font-mono">DEV_USERS_PASSWORD</code> on the backend.
          </p>
        </div>

        <div className="mx-auto mt-8 text-center">
          <p className="text-xs text-slate-400">
            ZameenAI &mdash; Land Acquisition &amp; Records Management System
          </p>
        </div>
      </div>
    </div>
  );
}
