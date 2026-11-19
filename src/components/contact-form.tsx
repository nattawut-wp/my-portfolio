"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/data/site";

const projectTypes = ["Product design", "Design system", "Mobile app", "Something else"];
const budgets = ["Under €20k", "€20k – €50k", "€50k +", "Not sure yet"];

// ฟอร์มนี้ยังไม่มี backend → ตอนกดส่ง จะเปิดโปรแกรมอีเมลของผู้ใช้พร้อมข้อความที่กรอกไว้
// (อยากให้ส่งเข้าอีเมลอัตโนมัติ ภายหลังค่อยต่อกับบริการอย่าง Resend หรือ Formspree)
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // ห้าม browser reload หน้า
    const data = new FormData(event.currentTarget);

    const subject = `Project enquiry from ${data.get("name")}`;
    const body = [
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Project type: ${data.get("type") || "-"}`,
      `Budget: ${data.get("budget") || "-"}`,
      "",
      `${data.get("message")}`,
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border bg-card p-6 sm:p-10">
      <div>
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Project enquiry</p>
        <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em]">Tell me about the work.</h2>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Name" htmlFor="name">
          <Input id="name" name="name" required placeholder="Your name" className="h-11" />
        </Field>
        <Field label="Email" htmlFor="email">
          <Input id="email" name="email" type="email" required placeholder="you@company.com" className="h-11" />
        </Field>

        <Field label="Project type">
          <Select name="type">
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder="Choose one" />
            </SelectTrigger>
            <SelectContent>
              {projectTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Budget">
          <Select name="budget">
            <SelectTrigger className="h-11 w-full">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              {budgets.map((b) => (
                <SelectItem key={b} value={b}>
                  {b}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="The project" htmlFor="message">
        <Textarea
          id="message"
          name="message"
          required
          rows={6}
          placeholder="What are you building, who is it for, and what’s in the way?"
        />
      </Field>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          I’ll only use these details to reply. No lists, no newsletters.
        </p>
        <Button type="submit" className="h-11 rounded-full bg-accent px-6 text-accent-foreground hover:bg-accent/85">
          Send message ↗
        </Button>
      </div>

      {sent && (
        <p role="status" className="text-sm text-live">
          Your email app should open now. If it doesn’t, write to {site.email}.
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
