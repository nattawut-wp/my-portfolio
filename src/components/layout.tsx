import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ชิ้นส่วนพื้นฐานที่ทุกหน้าใช้ร่วมกัน — ดีไซน์ต้นฉบับใช้รูปแบบนี้ซ้ำทั้งเว็บ

/** กล่องกลางจอ กว้างไม่เกิน 1200px (เหมือนต้นฉบับ) */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

/** 1 section = มีเส้นคั่นด้านบนยาวเต็มจอ + ระยะห่างบนล่าง */
export function Section({
  children,
  className,
  border = true,
}: {
  children: ReactNode;
  className?: string;
  border?: boolean;
}) {
  return (
    <section className={cn(border && "border-t", "py-20 sm:py-28")}>
      <Container className={className}>{children}</Container>
    </section>
  );
}

/** ป้ายตัวเล็ก ตัวพิมพ์ใหญ่ ห่าง ๆ เช่น "SELECTED WORK" */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn("text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase", className)}>
      {children}
    </p>
  );
}

/** จุดเขียวกระพริบ = "ว่างรับงาน" */
export function LiveDot() {
  return (
    <span className="relative flex size-1.5">
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-live opacity-60" />
      <span className="relative inline-flex size-1.5 rounded-full bg-live" />
    </span>
  );
}

/** รูปขาวดำ (หรือสี ถ้าใส่ color) + ขีดมุมซ้ายบน/ขวาล่าง (ลายเซ็นของดีไซน์นี้) */
export function FramedImage({
  src,
  alt,
  className,
  sizes,
  priority = false,
  hover = false,
  color = false,
}: {
  src: string;
  alt: string;
  className?: string; // ใส่ขนาด/สัดส่วน เช่น "aspect-[4/5]"
  sizes: string;
  priority?: boolean;
  hover?: boolean; // ซูมเล็กน้อยเมื่อเอาเมาส์ชี้ (ใช้คู่กับ class "group" ของตัวแม่)
  color?: boolean; // true = แสดงสีจริง, ไม่ใส่ = ขาวดำตามดีไซน์
}) {
  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          "object-cover",
          !color && "grayscale",
          hover && "transition-transform duration-700 ease-out group-hover:scale-[1.03]",
        )}
      />
      <span aria-hidden className="absolute top-2.5 left-2.5 size-3 border-t border-l border-white/70" />
      <span aria-hidden className="absolute right-2.5 bottom-2.5 size-3 border-r border-b border-white/70" />
    </div>
  );
}
