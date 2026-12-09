/**
 * ลิงก์เมนูนี้คือหน้าที่เปิดอยู่ไหม
 * - หน้าแรก: ต้องตรงเป๊ะ (ไม่งั้นทุกหน้าจะนับว่าเป็นหน้าแรก เพราะทุก URL ขึ้นต้นด้วย /en)
 * - หน้าอื่น: ตรงเป๊ะ หรือเป็นหน้าย่อย เช่น /en/work/photo-ecommerce นับเป็น Work
 */
export function isActive(pathname: string, href: string, home: string): boolean {
  if (href === home) return pathname === home;
  return pathname === href || pathname.startsWith(`${href}/`);
}
