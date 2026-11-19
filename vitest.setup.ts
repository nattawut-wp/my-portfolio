// เพิ่มคำสั่งตรวจ DOM ให้ expect เช่น toBeInTheDocument(), toHaveAttribute()
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// ล้างหน้าจอจำลองหลังแต่ละเทสต์ เทสต์จะได้ไม่กวนกัน
afterEach(() => cleanup());
