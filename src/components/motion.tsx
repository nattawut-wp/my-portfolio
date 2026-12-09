"use client";
// "use client" = component นี้ทำงานบน browser (เพราะต้องรู้ว่าผู้ใช้ scroll มาถึงหรือยัง)

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { segmentText } from "@/lib/segment";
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

/** ข้อความที่ตัวอักษรค่อย ๆ ลอยขึ้นทีละตัว (เหมือนใน Framer) — รองรับภาษาไทย */
export function RevealText({
  text,
  locale = "en",
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  text: string;
  locale?: string; // ภาษาของข้อความ ใช้ตัดคำ/ตัวอักษรให้ถูก (สำคัญมากกับภาษาไทย)
  as?: ElementType;
  className?: string;
  delay?: number; // หน่วงก่อนเริ่ม (วินาที)
}) {
  const { ref, inView } = useInView<HTMLElement>();

  // ก่อนเลื่อนมาถึง: แสดงข้อความทั้งก้อนแบบซ่อนไว้ (server กับ browser จะได้ HTML ตรงกัน)
  // พอเลื่อนมาถึง: ค่อยแบ่งเป็นตัวอักษรแล้วเล่น animation
  let index = 0;
  const content = inView
    ? segmentText(text, locale).map((letters, w) =>
        // ช่องว่างระหว่างคำ: ใช้ช่องว่างธรรมดา ให้ browser ตัดบรรทัดตรงนี้แล้วทิ้งช่องว่างไป
        // (ถ้าห่อด้วย inline-block มันจะตกไปอยู่บรรทัดใหม่ กลายเป็นบรรทัดว่าง/ย่อหน้าเกิน)
        letters.join("").trim() === "" ? (
          " "
        ) : (
          // แต่ละคำห่อด้วย span ที่ไม่ยอมตัดบรรทัดกลางคำ
          <span key={w} aria-hidden className="inline-block whitespace-pre">
            {letters.map((char) => {
              const i = index++;
              return (
                <span key={i} className="letter" style={{ animationDelay: `${delay + i * 0.025}s` }}>
                  {char}
                </span>
              );
            })}
          </span>
        ),
      )
    : <span aria-hidden className="letter">{text}</span>;

  return (
    <Tag ref={ref} className={cn(inView && "is-visible", className)} aria-label={text}>
      {content}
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
