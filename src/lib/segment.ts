// แบ่งข้อความเป็น "คำ" แล้วแต่ละคำแบ่งเป็น "ตัวอักษร" สำหรับ animation ทีละตัว
//
// ทำไมไม่ใช้ text.split("")?
//  - ภาษาไทยมีสระ/วรรณยุกต์ที่ซ้อนบนพยัญชนะ เช่น "ที่" = ท + ี + ่  ถ้าแยกเป็น 3 ชิ้นจะแสดงผลเพี้ยน
//  - ภาษาไทยไม่เว้นวรรคระหว่างคำ ถ้าแบ่งคำด้วย " " ทั้งประโยคจะกลายเป็นคำเดียวและตัดบรรทัดไม่ได้
// Intl.Segmenter (มีใน browser และ Node) รู้กฎของแต่ละภาษา จึงแก้ได้ทั้งสองปัญหา

export function segmentText(text: string, locale: string): string[][] {
  const words = new Intl.Segmenter(locale, { granularity: "word" });
  const letters = new Intl.Segmenter(locale, { granularity: "grapheme" });

  return Array.from(words.segment(text), ({ segment }) =>
    Array.from(letters.segment(segment), (l) => l.segment),
  );
}
