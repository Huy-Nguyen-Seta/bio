"use client";

import { useState } from "react";

export default function NewsletterForm({ button }: { button: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  return (
    <form
      className="footer-form"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const email = String(new FormData(form).get("email") ?? "");
        setState("sending");
        try {
          const r = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
          if (!r.ok) throw new Error();
          form.reset();
          setState("done");
        } catch {
          setState("error");
        }
        setTimeout(() => setState("idle"), 3500);
      }}
    >
      <div className="form-group">
        <input type="email" name="email" placeholder="Email" required />
        <button type="submit" disabled={state === "sending"}>
          {state === "done" ? "Đã đăng ký ✓" : state === "error" ? "Có lỗi, thử lại" : button}
        </button>
      </div>
    </form>
  );
}
