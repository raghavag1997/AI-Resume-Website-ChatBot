"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Msg = {
  role: "user" | "assistant";
  content: string;
};

const SUGGESTED_QUESTIONS = [
  "Give me a 30-second introduction of your career.",
  "What roles have you held and what changed at each step?",
  "What are your core DevOps strengths and how do you apply them?",
  "Summarize your cloud certifications and focus.",
  "How should a hiring manager think about your experience timeline?",
];

export default function DigitalTwinPage() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Hi — I’m Raghav’s Digital Twin. Ask anything about my DevOps/DevSecOps career, experience timeline, skills, certifications, or education.",
    },
  ]);
  const [input, setInput] = useState("");
  const [pending, setPending] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const recognitionRef = useRef<
    (SpeechRecognition & { lang: string }) | null
  >(null);

  const canSend = input.trim().length > 0 && !pending;

  useEffect(() => {
    setSpeechSupported(typeof window !== "undefined" && "speechSynthesis" in window);
    setVoiceSupported(
      typeof window !== "undefined" &&
        (("SpeechRecognition" in window) || ("webkitSpeechRecognition" in window)),
    );
  }, []);

  useEffect(() => {
    if (!voiceSupported || recognitionRef.current) return;
    const Ctor =
      (window as unknown as { SpeechRecognition?: SpeechRecognitionConstructor })
        .SpeechRecognition ??
      (window as unknown as {
        webkitSpeechRecognition?: SpeechRecognitionConstructor;
      }).webkitSpeechRecognition;
    if (!Ctor) return;

    const rec = new Ctor();
    rec.continuous = false;
    rec.interimResults = true;
    rec.lang = "en-IN";

    rec.onresult = (event: SpeechRecognitionEvent) => {
      let transcript = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i]?.[0]?.transcript ?? "";
      }
      if (transcript) setInput(transcript);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);

    recognitionRef.current = rec;
  }, [voiceSupported]);

  function speak(text: string) {
    if (!speechSupported) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 1;
    utter.pitch = 1;
    utter.volume = 1;
    utter.lang = "en-IN";
    synth.speak(utter);
  }

  function stopSpeaking() {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
  }

  function toggleListening() {
    if (!voiceSupported) return;
    const rec = recognitionRef.current;
    if (!rec) return;
    if (listening) {
      try {
        rec.stop();
      } catch {
        // ignore
      }
      setListening(false);
      return;
    }
    setListening(true);
    try {
      rec.start();
    } catch {
      setListening(false);
    }
  }

  const payloadMessages = useMemo(
    () =>
      messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    [messages],
  );

  async function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || pending) return;

    if (autoSpeak) stopSpeaking();
    abortRef.current?.abort();
    const ac = new AbortController();
    abortRef.current = ac;

    setPending(true);
    setInput("");

    const nextMessages: Msg[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);

    try {
      const res = await fetch("/api/digital-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: ac.signal,
        body: JSON.stringify({ messages: nextMessages }),
      });

      const data = (await res.json().catch(() => null)) as
        | { content?: string; error?: string; details?: unknown }
        | null;

      if (!res.ok) {
        const detailText =
          typeof data?.error === "string"
            ? data.error
            : "Request failed. Please try again.";
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              `I couldn’t reach the AI service right now. ` +
              `(${detailText})`,
          },
        ]);
        return;
      }

      const content =
        typeof data?.content === "string" && data.content.trim()
          ? data.content.trim()
          : "I don’t have enough information from the profile to answer that.";

      setMessages((prev) => [...prev, { role: "assistant" as const, content }]);
      if (autoSpeak) speak(stripMarkdownForTts(content));
    } catch (e: unknown) {
      if ((e as { name?: string })?.name === "AbortError") return;
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Something went wrong while sending your message. Please try again.",
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="mx-auto w-full max-w-4xl px-6 py-10">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-zinc-300">
              Digital Twin
            </p>
            <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              Ask about Raghav Agarwal’s DevOps career
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-zinc-300">
              This assistant answers using the content from the resume/profile.
              It won’t invent details.
            </p>
          </div>
          <div className="hidden shrink-0 md:block">
            <Link
              href="/"
              className="inline-flex h-10 items-center justify-center rounded-full border border-white/10 bg-white/5 px-4 text-sm font-semibold text-zinc-50 backdrop-blur hover:bg-white/10"
            >
              Back to portfolio
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-4xl px-6 pb-14">
        <div className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur">
          <div className="flex flex-col gap-3 border-b border-white/10 p-5 md:flex-row md:items-center md:justify-between">
            <p className="text-sm font-semibold text-zinc-50">Chat</p>
            <div className="flex flex-wrap items-center gap-2">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => send(q)}
                  disabled={pending}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 hover:bg-white/10 disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
              <div className="mx-1 hidden h-4 w-px bg-white/10 md:block" />
              <button
                type="button"
                onClick={() => setAutoSpeak((v) => !v)}
                disabled={!speechSupported}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-zinc-200 hover:bg-white/10 disabled:opacity-50"
                title={
                  speechSupported
                    ? "Automatically read assistant replies"
                    : "Text-to-speech not supported in this browser"
                }
              >
                {autoSpeak ? "Auto voice: On" : "Auto voice: Off"}
              </button>
            </div>
          </div>

          <div className="max-h-[60vh] space-y-4 overflow-auto p-5">
            {messages.map((m, idx) => (
              <MessageBubble
                key={idx}
                role={m.role}
                content={m.content}
                canSpeak={speechSupported && m.role === "assistant"}
                onSpeak={() => speak(stripMarkdownForTts(m.content))}
                onStop={stopSpeaking}
              />
            ))}
            {pending ? (
              <div className="text-xs text-zinc-400">Thinking…</div>
            ) : null}
          </div>

          <form
            className="border-t border-white/10 p-5"
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
          >
            <div className="flex flex-col gap-3 md:flex-row">
              <div className="flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-zinc-950/40 px-2.5">
                <button
                  type="button"
                  onClick={toggleListening}
                  disabled={!voiceSupported || pending}
                  className={[
                    "inline-flex h-9 items-center justify-center rounded-xl border px-3 text-xs font-semibold",
                    listening
                      ? "border-cyan-400/30 bg-cyan-400/15 text-cyan-200"
                      : "border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10",
                    !voiceSupported || pending ? "opacity-50" : "",
                  ].join(" ")}
                  title={
                    voiceSupported
                      ? listening
                        ? "Stop recording"
                        : "Speak your question"
                      : "Voice input not supported in this browser"
                  }
                >
                  {listening ? "Listening…" : "Mic"}
                </button>
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder='Ask: "What’s your current role and focus?"'
                  className="h-11 w-full bg-transparent px-2 text-sm text-zinc-50 placeholder:text-zinc-500 outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={!canSend}
                className="inline-flex h-11 items-center justify-center rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-6 text-sm font-semibold text-zinc-950 disabled:opacity-50"
              >
                Send
              </button>
            </div>
            <p className="mt-3 text-xs text-zinc-500">
              Powered by OpenRouter · model{" "}
              <span className="font-semibold text-zinc-400">
                gpt-oss-120b:free
              </span>
            </p>
          </form>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <a
            className="text-sm font-semibold text-zinc-200 hover:underline"
            href="/Raghav-Agarwal-Resume.pdf"
            target="_blank"
            rel="noreferrer"
          >
            Download Resume (PDF)
          </a>
          <a
            className="text-sm font-semibold text-zinc-200 hover:underline"
            href="mailto:iamragh@gmail.com"
          >
            Email: iamragh@gmail.com
          </a>
        </div>
      </main>
    </div>
  );
}

function MessageBubble({
  role,
  content,
  canSpeak,
  onSpeak,
  onStop,
}: {
  role: "user" | "assistant";
  content: string;
  canSpeak?: boolean;
  onSpeak?: () => void;
  onStop?: () => void;
}) {
  const isUser = role === "user";
  return (
    <div className={isUser ? "flex justify-end" : "flex justify-start"}>
      <div className="max-w-[85%]">
        <div
          className={[
            "rounded-2xl px-4 py-3 text-sm leading-6",
            isUser
              ? "bg-gradient-to-r from-violet-500 to-cyan-400 text-zinc-950"
              : "border border-white/10 bg-zinc-950/40 text-zinc-100",
          ].join(" ")}
        >
        {isUser ? (
          <p className="whitespace-pre-wrap font-medium">{content}</p>
        ) : (
          <div className="prose prose-invert prose-sm max-w-none">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                p: (props) => (
                  <p {...props} className="my-2 text-zinc-100" />
                ),
                strong: (props) => (
                  <strong
                    {...props}
                    className="font-semibold text-cyan-200"
                  />
                ),
                ul: (props) => (
                  <ul
                    {...props}
                    className="my-2 list-disc space-y-1 pl-5 marker:text-violet-300"
                  />
                ),
                ol: (props) => (
                  <ol
                    {...props}
                    className="my-2 list-decimal space-y-1 pl-5 marker:text-violet-300"
                  />
                ),
                li: (props) => <li {...props} className="text-zinc-100" />,
                a: (props) => (
                  <a
                    {...props}
                    className="font-medium text-cyan-200 underline decoration-white/20 underline-offset-4 hover:text-cyan-100"
                    target="_blank"
                    rel="noreferrer"
                  />
                ),
                code: (props) => (
                  <code
                    {...props}
                    className="rounded-md border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[0.85em] text-zinc-100"
                  />
                ),
                blockquote: (props) => (
                  <blockquote
                    {...props}
                    className="my-2 border-l-2 border-violet-400/50 pl-3 text-zinc-200"
                  />
                ),
              }}
            >
              {content}
            </ReactMarkdown>
          </div>
        )}
        </div>
        {canSpeak ? (
          <div className="mt-2 flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={onSpeak}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-200 hover:bg-white/10"
            >
              Play audio
            </button>
            <button
              type="button"
              onClick={onStop}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-semibold text-zinc-200 hover:bg-white/10"
            >
              Stop
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function stripMarkdownForTts(md: string) {
  return md
    .replace(/```[\s\S]*?```/g, "")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[*_~>#-]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

