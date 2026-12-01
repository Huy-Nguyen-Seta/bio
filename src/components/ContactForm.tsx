"use client";

import { useState } from "react";

export default function ContactForm({ submitLabel, successMessage }: { submitLabel: string; successMessage: string }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const err: Record<string, string> = {};
    if (!get("name")) err.name = "Vui lòng nhập họ và tên.";
    if (!/^\S+@\S+\.\S+$/.test(get("email"))) err.email = "Email chưa hợp lệ.";
    if (!/^[0-9 +().-]{8,}$/.test(get("tel"))) err.tel = "Số điện thoại chưa hợp lệ.";
    if (!get("message")) err.message = "Vui lòng nhập nội dung.";
    setErrors(err);
    if (Object.keys(err).length) return;
    setState("sending");
    const form = e.currentTarget;
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: get("name"), email: get("email"), tel: get("tel"), title: get("title"), message: get("message") }),
      });
      if (!r.ok) throw new Error();
      form.reset();
      setState("done");
      setTimeout(() => setState("idle"), 6000);
    } catch {
      setState("error");
    }
  };

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      {(
        [
          ["name", "Họ và tên *", "text"],
          ["email", "Email *", "email"],
          ["tel", "Số điện thoại *", "tel"],
          ["title", "Tiêu đề", "text"],
        ] as const
      ).map(([n, ph, type]) => (
        <div key={n} className={`form-group${errors[n] ? " error" : ""}`}>
          <input name={n} type={type} placeholder={ph} aria-label={ph} />
          {errors[n] && <small>{errors[n]}</small>}
        </div>
      ))}
      <div className={`form-group${errors.message ? " error" : ""}`}>
        <textarea name="message" placeholder="Nội dung *" aria-label="Nội dung" />
        {errors.message && <small>{errors.message}</small>}
      </div>
      <div className="form-actions">
        <button className="btn-solid" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Đang gửi…" : submitLabel}
        </button>
        {state === "done" && <span className="ok">{successMessage}</span>}
        {state === "error" && <span className="ok" style={{ color: "#e5484d" }}>Không gửi được, vui lòng thử lại.</span>}
      </div>
    </form>
  );
}
