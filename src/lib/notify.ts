import nodemailer from "nodemailer";

export async function deliverLeadNotification(leadId: string) {
  const host = process.env.SMTP_HOST;
  if (!host) return { skipped: true, reason: "SMTP_NOT_CONFIGURED" };

  const { prisma } = await import("@/lib/db");
  const lead = await prisma.lead.findUnique({ where: { id: leadId } });
  if (!lead) throw new Error("Lead not found");
  const transport = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD }
      : undefined,
  });
  await transport.sendMail({
    from: process.env.SMTP_FROM,
    to: process.env.ADMIN_EMAIL,
    subject: `New PW-Surge enquiry: ${lead.solutionSlug ?? "Help me choose"}`,
    text: `A new enquiry was saved.\n\nName: ${lead.name}\nContact: ${lead.contactMethod}\nSolution: ${lead.solutionSlug ?? "Not selected"}\nRequest: ${lead.requestType}\n\nOpen the owner dashboard to review the lead.`,
  });
  return { skipped: false };
}
