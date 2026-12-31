import { overviewReport } from "@/lib/analytics-report";
import { prisma } from "@/lib/db";
import { currentAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await currentAdmin();
  const now = new Date();
  const from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const [report, leads, overdue] = await Promise.all([
    overviewReport(from, now),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 25 }),
    prisma.lead.findMany({
      where: { nextActionAt: { lt: now }, status: { notIn: ["WON", "LOST", "SPAM"] } },
      orderBy: { nextActionAt: "asc" },
      take: 25,
    }),
  ]);

  return (
    <section className="admin-shell">
      <h1>Owner overview</h1>
      <p>Live data for the previous 30 days, Asia/Kolkata reporting period.</p>
      <div className="metric-grid">
        {[
          ["Unique visitors", report.uniqueVisitors],
          ["Sessions", report.sessions],
          ["Page views", report.pageViews],
          ["Valid leads", report.leads],
          ["Qualified", report.qualified],
          ["Conversion", report.conversion == null ? "Unavailable" : `${report.conversion}%`],
        ].map(([label, value]) => (
          <article key={label}><small>{label}</small><strong>{value}</strong></article>
        ))}
      </div>
      <h2>Lead inbox</h2>
      {leads.length === 0 ? <p>No leads yet.</p> : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Solution</th><th>Status</th><th>Created</th></tr></thead>
            <tbody>{leads.map((lead) => <tr key={lead.id}><td>{lead.name}</td><td>{lead.solutionSlug ?? "Help me choose"}</td><td>{lead.status}</td><td>{lead.createdAt.toLocaleString("en-IN")}</td></tr>)}</tbody>
          </table>
        </div>
      )}
      <h2>Overdue follow-ups</h2>
      {overdue.length === 0 ? <p>No overdue follow-ups.</p> : overdue.map((lead) => <p key={lead.id}>{lead.name} — {lead.nextActionAt?.toLocaleString("en-IN")}</p>)}
    </section>
  );
}
