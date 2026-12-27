"use client";
import { useState } from "react";
import { api, authClient } from "@/lib/client";
import Button from "./ui/Button";

export default function Chat() {
  const { data } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function send(e) {
    e.preventDefault();
    if (!text.trim()) return;
    const next = [...messages, { role: "user", content: text }];
    setMessages(next); setText(""); setBusy(true); setError("");
    try {
      const { reply } = await api("/ai/chat", { method: "POST", timeout: 60000, body: JSON.stringify({ messages: next }) });
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (err) { setError(err.message); }
    setBusy(false);
  }
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {open && (
        <section aria-label="CaterPro Assistant" className="w-[min(90vw,22rem)] border border-accent bg-base-100 p-4">
          <h2 className="text-2xl">CaterPro Assistant</h2>
          <div aria-live="polite" className="my-3 h-72 space-y-2 overflow-y-auto text-sm">
            {messages.length === 0 && <p className="text-muted">Tell me your event, guest count and budget.</p>}
            {messages.map((m, i) => <p key={i} className={`whitespace-pre-wrap p-2 ${m.role === "user" ? "bg-primary text-base-100" : "bg-base-200"}`}>{m.content}</p>)}
            {busy && <p>Thinking...</p>}
            {error && <p role="alert">{error}</p>}
          </div>
          {data ? (
            <form onSubmit={send} className="flex gap-2">
              <input value={text} onChange={(e) => setText(e.target.value)} aria-label="Message" className="min-w-0 flex-1 border border-base-content/30 p-2 text-sm" />
              <Button type="submit" disabled={busy}>Send</Button>
            </form>
          ) : <Button href="/login">Login to chat</Button>}
        </section>
      )}
      <Button onClick={() => setOpen(!open)}>{open ? "Close" : "Ask CaterPro"}</Button>
    </div>
  );
}

