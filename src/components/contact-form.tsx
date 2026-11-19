"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  t: Dictionary["contact"]["form"]; // ข้อความของฟอร์มในภาษาที่เลือก
  email: string;
};

// ฟอร์มนี้ยังไม่มี backend → ตอนกดส่ง จะเปิดโปรแกรมอีเมลของผู้ใช้พร้อมข้อความที่กรอกไว้
// (อยากให้ส่งเข้าอีเมลอัตโนมัติ ภายหลังค่อยต่อกับบริการอย่าง Resend หรือ Formspree)
export function ContactForm({ t, email }: Props) {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // ห้าม browser reload หน้า
    const data = new FormData(event.currentTarget);

    const subject = `${t.subject} ${data.get("name")}`;
    const body = [
      `${t.name}: ${data.get("name")}`,
      `${t.email}: ${data.get("email")}`,
      `${t.type}: ${data.get("type") || "-"}`,
      `${t.budget}: ${data.get("budget") || "-"}`,
      "",
      `${data.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border bg-card p-6 sm:p-10">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">{t.label}</p>
        <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em]">{t.title}</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label={t.name} htmlFor="name">
          <Input id="name" name="name" required placeholder={t.namePlaceholder} className="h-11" />
        </Field>
        <Field label={t.email} htmlFor="email">
          <Input id="email" name="email" type="email" required placeholder={t.emailPlaceholder} className="h-11" />
        </Field>

        <Field label={t.type}>
          <Select name="type">
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder={t.typePlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {t.types.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label={t.budget}>
          <Select name="budget">
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder={t.budgetPlaceholder} />
            </SelectTrigger>
            <SelectContent>
              {t.budgets.map((option) => (
                <SelectItem key={option} value={option}>
                  {option}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label={t.message} htmlFor="message">
        <Textarea id="message" name="message" required rows={6} placeholder={t.messagePlaceholder} />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">{t.privacy}</p>
        <Button type="submit" className="h-11 rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/85">
          {t.submit}
        </Button>
      </div>

      {sent && (
        <p role="status" className="text-sm text-live">
          {t.sent} {email}
        </p>
      )}
    </form>
  );
}

// กล่องเล็ก ๆ ที่รวม label + ช่องกรอก ไว้ด้วยกัน (จะได้ไม่ต้องเขียนซ้ำ)
function Field({ label, htmlFor, children }: { label: string; htmlFor?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor} className="text-muted-foreground">
        {label}
      </Label>
      {children}
    </div>
  );
}
