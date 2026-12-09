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

// สไตล์ช่องกรอกให้เหมือนต้นฉบับ: สูง 48px พื้นเข้มกว่าการ์ด มุมโค้งนิดเดียว
const field = "h-12 rounded-sm border-border bg-background px-3.5 text-[15px] dark:bg-background";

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
    <form onSubmit={handleSubmit} className="space-y-6 rounded-md border bg-card p-6 sm:p-8">
      <div>
        <p className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">{t.label}</p>
        <h2 className="mt-1.5 text-2xl tracking-[-0.02em]">{t.title}</h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t.name} htmlFor="name">
          <Input id="name" name="name" required placeholder={t.namePlaceholder} className={field} />
        </Field>
        <Field label={t.email} htmlFor="email">
          <Input id="email" name="email" type="email" required placeholder={t.emailPlaceholder} className={field} />
        </Field>

        <Field label={t.type}>
          <Select name="type" defaultValue={t.types[0]}>
            <SelectTrigger className={`${field} w-full`}>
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
          <Select name="budget" defaultValue={t.budgets[0]}>
            <SelectTrigger className={`${field} w-full`}>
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
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={t.messagePlaceholder}
          className="min-h-36 rounded-sm border-border bg-background px-3.5 py-3 text-[15px] dark:bg-background"
        />
      </Field>

      <p className="text-xs text-muted-foreground">{t.privacy}</p>

      <Button type="submit" className="h-12 w-full rounded-full text-[15px]">
        {t.submit}
      </Button>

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
      <Label
        htmlFor={htmlFor}
        className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}
