import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, getLocaleRedirect } from "@/i18n/config";

// proxy ทำงาน "ก่อน" ทุกหน้า: ถ้า URL ยังไม่มีภาษา (เช่น "/" หรือ "/work")
// จะพาไป "/en/..." (หรือภาษาที่ผู้ใช้เคยเลือกไว้ใน cookie)
export function proxy(request: NextRequest) {
  const target = getLocaleRedirect(request.nextUrl.pathname, request.cookies.get(LOCALE_COOKIE)?.value);
  if (!target) return; // มีภาษาอยู่แล้ว ปล่อยผ่าน

  const url = request.nextUrl.clone();
  url.pathname = target;
  return NextResponse.redirect(url);
}

export const config = {
  // ไม่ต้องทำกับไฟล์ระบบของ Next.js และไฟล์ที่มีนามสกุล (รูป, icon.svg ฯลฯ)
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
