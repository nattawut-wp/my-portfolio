"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";

// คืนค่า false ตอน render บน server และ true เมื่อมาถึง browser แล้ว
// (server ไม่รู้ว่าผู้ใช้เลือกธีมอะไรไว้ ถ้าวาดไอคอนเลยจะไม่ตรงกับ browser)
const subscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}

export function ThemeToggle({ labels }: { labels: { toLight: string; toDark: string } }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = !mounted || resolvedTheme !== "light"; // ก่อน mount ถือว่ามืด (ค่าเริ่มต้น)
  const label = isDark ? labels.toLight : labels.toDark;

  return (
    <Button
      variant="ghost"
      size="icon-sm"
      aria-label={label}
      title={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded-full"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  );
}
