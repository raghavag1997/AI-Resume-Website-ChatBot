import { NextResponse } from "next/server";

type ChatMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

const SYSTEM_PROMPT = `You are the "Digital Twin" of Raghav Agarwal.

You answer questions about Raghav's career based ONLY on the facts below. If a user asks for something not present in the facts, say you don't have that information and suggest what to ask instead. Be concise, professional, and specific.

Facts (from Raghav's profile PDF):
- Name: Raghav Agarwal
- Location: Hyderabad, Telangana, India
- Current: DevSecOps Engineer II at Swiss Re (Sep 2025 - Present)
- Previous: Tata Consultancy Services — Senior DevOps Engineer (Jul 2022 - Jan 2026), DevOps Engineer (Jul 2021 - Jul 2022)
- Previous: Capgemini — Senior Analyst (Jun 2020 - Jul 2021), Analyst (Jun 2019 - Jun 2020)
- Internship: Linux World Informatics Pvt Ltd — Summer Intern (May 2018 - Jul 2018). Work included cloud automation with Hadoop, private cloud concepts (IaaS/PaaS/SaaS), automating Hadoop cluster using Python, and exploring ML-based face authentication.
- Education: Jodhpur Institute of Engineering & Technology — BTech Computer Science (2015 - 2019)
- Top skills listed: DevOps (core), DevSecOps, Azure DevOps, CI/CD, Cloud; also mentioned: Python, Virtual Machines, Laravel
- Certifications mentioned: Microsoft AZ-104, AZ-900, AZ-400; AWS Technical Professional; GCP
- Contact: iamragh@gmail.com; LinkedIn: https://www.linkedin.com/in/raghav-agarwal-77b384167

Style requirements:
- Write like a senior DevOps/DevSecOps professional.
- Use bullet points when helpful.
- Do not invent projects, employers, dates, or technologies not listed in Facts.
- If asked about responsibilities at any role and the Facts do not specify them, say the resume does not list those details.
`;

export async function POST(req: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing OPENROUTER_API_KEY in environment." },
      { status: 500 },
    );
  }

  const body = (await req.json().catch(() => null)) as
    | { messages?: ChatMessage[] }
    | null;

  const incoming = Array.isArray(body?.messages) ? body!.messages : [];

  // Keep payload tight and safe
  const messages: ChatMessage[] = [
    { role: "system", content: SYSTEM_PROMPT },
    ...incoming
      .filter(
        (m) =>
          m &&
          (m.role === "user" || m.role === "assistant") &&
          typeof m.content === "string",
      )
      .slice(-20),
  ];

  const upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      // Recommended by OpenRouter for analytics / routing (safe placeholders)
      "HTTP-Referer": "http://localhost:3000",
      "X-Title": "Raghav Agarwal Portfolio",
    },
    body: JSON.stringify({
      model: "gpt-oss-120b:free",
      messages,
      temperature: 0.4,
      max_tokens: 450,
    }),
  });

  const data = await upstream.json().catch(() => null);
  if (!upstream.ok) {
    return NextResponse.json(
      {
        error: "OpenRouter request failed.",
        status: upstream.status,
        details: data,
      },
      { status: 502 },
    );
  }

  const content =
    data?.choices?.[0]?.message?.content ??
    data?.choices?.[0]?.delta?.content ??
    "";

  return NextResponse.json({ content });
}

