"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ReactNode } from "react";

// ครอบทั้งเว็บไว้ เพื่อให้ทุก component รู้ว่าตอนนี้เป็นธีมอะไร
// next-themes จะใส่ class "dark" หรือ "light" ที่แท็ก <html> และจำค่าไว้ใน localStorage ให้เอง
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark" // ค่าเริ่มต้น = โหมดมืด
      enableSystem={false} // ไม่ต้องตามการตั้งค่าของเครื่อง
      disableTransitionOnChange // ตอนสลับธีม ไม่ต้องให้สีค่อย ๆ เปลี่ยนทุกจุด (ดูกระตุก)
    >
      {children}
    </NextThemesProvider>
  );
}
