"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Application {
  _id: string;
  userName: string;
  userEmail: string;
  contactNumber: string;
  latitude: number;
  longitude: number;
  addressDescription?: string;
  quotedPrice: number;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [applications, setApplications] = useState<Application[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    async function bootstrap() {
      const meRes = await fetch("/api/auth/me");
      const me = await meRes.json();
      if (!me.user || me.user.role !== "admin") {
        router.replace("/login?role=admin");
        return;
      }
      const res = await fetch("/api/applications");
      if (res.ok) {
        const data = await res.json();
        setApplications(data.applications || []);
      }
      setLoading(false);
    }
    bootstrap();
  }, [router]);

  async function updateStatus(id: string, status: "approved" | "rejected") {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/applications/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Failed to update status");
      }
      setApplications((prev) =>
        prev.map((app) => (app._id === id ? data.application : app))
      );
    } catch (error) {
      console.error(error);
    } finally {
      setUpdatingId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-200">
        Loading admin dashboard...
      </div>
    );
  }

  const pending = applications.filter((a) => a.status === "pending");
  const decided = applications.filter((a) => a.status !== "pending");

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-3xl border border-emerald-400/40 bg-emerald-500/10 p-5 shadow-xl shadow-emerald-500/30">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-200">
              Govt review console
            </p>
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/auth/login", { method: "DELETE" });
                window.location.href = "/login?role=admin";
              }}
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/10"
            >
              Log out
            </button>
          </div>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Prioritise{" "}
            <span className="bg-gradient-to-r from-emerald-300 to-teal-200 bg-clip-text text-transparent">
              citizen land requests
            </span>{" "}
            with clarity.
          </h1>
        </div>
        <div className="flex flex-col items-end text-xs text-slate-100">
          <p>
            Pending:{" "}
            <span className="font-semibold text-amber-200">{pending.length}</span>
          </p>
          <p className="text-[11px] text-emerald-100/80">
            Decided: {decided.length}
          </p>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-3 rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300/80">
            Pending applications
          </p>
          {pending.length === 0 ? (
            <p className="text-[12px] text-slate-300/80">
              No pending requests at the moment. New citizen applications will
              appear here in real time.
            </p>
          ) : (
            <div className="space-y-3 text-xs">
              {pending.map((app) => (
                <div
                  key={app._id}
                  className="space-y-2 rounded-2xl border border-white/10 bg-slate-950/70 p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-50">
                        {app.userName}
                      </p>
                      <p className="text-[11px] text-slate-300/85">
                        {app.userEmail} • {app.contactNumber}
                      </p>
                    </div>
                    <p className="font-mono text-[11px] text-emerald-200">
                      {app.latitude.toFixed(4)}°N, {app.longitude.toFixed(4)}°E
                    </p>
                  </div>
                  <p className="text-[11px] text-slate-200/80">
                    {app.addressDescription || "No description provided."}
                  </p>
                  <p className="text-[11px] text-slate-300/90">
                    Quoted price:{" "}
                    <span className="font-semibold text-emerald-200">
                      ₹{app.quotedPrice.toLocaleString("en-IN")}
                    </span>
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <p className="text-[10px] text-slate-400/80">
                      Received on{" "}
                      {new Date(app.createdAt).toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        disabled={!!updatingId}
                        onClick={() => updateStatus(app._id, "rejected")}
                        className="rounded-full border border-red-400/60 bg-red-500/10 px-3 py-1.5 text-[11px] font-semibold text-red-200 transition hover:bg-red-500/20 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {updatingId === app._id
                          ? "Updating..."
                          : "Reject request"}
                      </button>
                      <button
                        type="button"
                        disabled={!!updatingId}
                        onClick={() => updateStatus(app._id, "approved")}
                        className="rounded-full bg-emerald-400 px-3 py-1.5 text-[11px] font-semibold text-slate-900 shadow-md shadow-emerald-500/40 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-70"
                      >
                        {updatingId === app._id
                          ? "Updating..."
                          : "Approve & mark"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-3 rounded-3xl border border-white/10 bg-black/40 p-5 shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300/80">
            Recent decisions
          </p>
          {decided.length === 0 ? (
            <p className="text-[12px] text-slate-300/80">
              Your approvals and rejections will be summarised here for quick
              review during demos.
            </p>
          ) : (
            <div className="space-y-3 text-xs">
              {decided.slice(0, 6).map((app) => (
                <div
                  key={app._id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-50">
                      {app.userName}
                    </p>
                    <p className="text-[11px] text-slate-300/85">
                      {app.addressDescription || "Land request"}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                      app.status === "approved"
                        ? "bg-emerald-400 text-slate-900"
                        : "bg-red-400/90 text-slate-900"
                    }`}
                  >
                    {app.status.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

