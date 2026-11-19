"use client";
// "use client" = component นี้ทำงานบน browser (เพราะต้องรู้ว่าผู้ใช้ scroll มาถึงหรือยัง)

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

// Hook เล็ก ๆ: คืนค่า true เมื่อ element โผล่เข้ามาในจอ (ครั้งแรก)
function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect(); // เล่นครั้งเดียวพอ
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

/** ข้อความที่ตัวอักษรค่อย ๆ ลอยขึ้นทีละตัว (เหมือนใน Framer) */
export function RevealText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number; // หน่วงก่อนเริ่ม (วินาที)
}) {
  const { ref, inView } = useInView<HTMLElement>();
  const words = text.split(" ");
  let index = 0;

  return (
    <Tag ref={ref} className={cn(inView && "is-visible", className)} aria-label={text}>
      {words.map((word, w) => (
        // แต่ละคำห่อด้วย span ที่ไม่ยอมตัดบรรทัดกลางคำ
        <span key={w} aria-hidden className="inline-block whitespace-nowrap">
          {Array.from(word).map((char) => {
            const i = index++;
            return (
              <span
                key={i}
                className="letter"
                style={{ animationDelay: `${delay + i * 0.025}s` }}
              >
                {char}
              </span>
            );
          })}
          {w < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}

/** กล่องที่ค่อย ๆ fade ขึ้นมาตอน scroll ถึง */
export function FadeIn({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={cn("fade-in", inView && "is-visible", className)}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
