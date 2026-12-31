export async function POST(req: Request) {
  const b = await req.json().catch(() => null);
  if (b?.website) return Response.json({ ok: true });
  const { name, email, message } = b ?? {};
  if (![name, email, message].every(v => typeof v === "string" && v.trim()) || !/^\S+@\S+\.\S+$/.test(email) || message.length > 5000)
    return Response.json({ ok: false }, { status: 400 });
  const r = await fetch("https://api.resend.com/emails", { method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: process.env.CONTACT_TO_EMAIL, reply_to: email, subject: `Portfolio message from ${name.slice(0, 100)}`, text: message }) });
  return Response.json({ ok: r.ok }, { status: r.ok ? 200 : 502 });
}
