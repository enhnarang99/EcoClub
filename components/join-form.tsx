"use client";

import { useState } from "react";
import type { FormEvent } from "react";

type FormState = "idle" | "submitting" | "success" | "error";

export default function JoinForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      interest: String(formData.get("interest") ?? ""),
    };

    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(result.error ?? "Бүртгүүлэхэд алдаа гарлаа.");
      }
      setState("success");
      setMessage("Баярлалаа! Тун удахгүй тантай холбогдоно.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(
        error instanceof Error
          ? error.message
          : "Сүлжээний алдаа гарлаа. Дахин оролдоно уу.",
      );
    }
  }

  return (
    <form className="join-form" onSubmit={handleSubmit}>
      <p className="form-heading">Эхний алхмаа өнөөдөр хийгээрэй.</p>
      <label htmlFor="join-name">Таны нэр</label>
      <input
        autoComplete="name"
        id="join-name"
        maxLength={100}
        name="name"
        placeholder="Нэрээ оруулна уу"
        required
      />
      <label htmlFor="join-email">И-мэйл хаяг</label>
      <input
        autoComplete="email"
        id="join-email"
        maxLength={254}
        name="email"
        placeholder="name@example.com"
        required
        type="email"
      />
      <label htmlFor="join-interest">Юунд оролцох сонирхолтой вэ?</label>
      <select id="join-interest" name="interest" defaultValue="general">
        <option value="general">Бүх санаачилга</option>
        <option value="planting">Мод тарих</option>
        <option value="cleanup">Цэвэрлэгээ, ангилан ялгалт</option>
        <option value="education">Эко боловсрол</option>
      </select>
      <button className="button button-dark form-submit" disabled={state === "submitting"} type="submit">
        {state === "submitting" ? "Илгээж байна..." : "EcoClub-д нэгдэх"}
        <span aria-hidden="true">↗</span>
      </button>
      <p aria-live="polite" className={`form-message ${state}`} role={state === "error" ? "alert" : "status"}>
        {message}
      </p>
      <p className="privacy-note">Таны мэдээллийг зөвхөн холбоо барихад ашиглана.</p>
    </form>
  );
}
