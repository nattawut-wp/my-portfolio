import { cn } from "@/lib/utils";

// ป้ายหัวข้อเล็ก ๆ ตัวพิมพ์ใหญ่ เช่น "SELECTED WORK"
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("flex items-center gap-2 text-[11px] tracking-[0.18em] text-muted-foreground uppercase", className)}>
      <span className="size-1.5 rounded-full bg-accent" />
      {children}
    </p>
  );
}

// จุดเขียวกระพริบ = "ว่างรับงาน"
export function LiveDot() {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60" />
      <span className="relative inline-flex size-2 rounded-full bg-live" />
    </span>
  );
}
