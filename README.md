# เว็บไซต์ ผศ.ดร.รชต สวนสวัสดิ์ (Dr.Aor Rachata Suansawat)

เว็บไซต์: https://rachata-acc.github.io/website-Dr.Aor-Rachata-Suansawat/

## วิธีเพิ่มผลงานใหม่ (3 ขั้นตอน)

1. เปิดไฟล์ `publications.csv` ใน GitHub แล้วกดไอคอนดินสอ (Edit)
2. เพิ่มบรรทัดใหม่ 1 บรรทัดต่อ 1 ผลงาน ตามลำดับคอลัมน์
   `year,type,level,index,authors,title,venue,link,award`
3. กด **Commit changes** รอประมาณ 1 นาที เว็บจะอัปเดตเอง และตัวเลขบนการ์ดจะนับใหม่อัตโนมัติ

| คอลัมน์ | ใส่อะไร | ตัวอย่าง |
|---|---|---|
| year | ปี พ.ศ. | 2570 |
| type | `journal` หรือ `conference` | journal |
| level | `national` หรือ `international` | national |
| index | ฐานข้อมูล (เว้นว่างได้) | TCI 1 / Scopus Q2 |
| authors | รายชื่อผู้แต่ง | รชต สวนสวัสดิ์ และ ... |
| title | ชื่อบทความ | ... |
| venue | วารสาร ปีที่ (ฉบับที่) หน้า | วารสารวิทยาการจัดการ ..., 9(1), 1–15 |
| link | ลิงก์ ThaiJO / DOI หรือ `papers/ชื่อไฟล์.pdf` (เว้นว่างได้) | https://doi.org/... |
| award | ชื่อรางวัล (เว้นว่างได้) | Best Paper Award |

**ข้อควรระวัง:** ถ้าข้อความในช่องใดมีเครื่องหมายจุลภาค ( , ) ให้ครอบทั้งช่องด้วยเครื่องหมายคำพูด เช่น `"วารสาร A, 9(1), 1–15"`
หรือแก้ไฟล์ด้วย Excel / Google Sheets แล้วบันทึกเป็น CSV UTF-8 จะจัดการให้อัตโนมัติ

## เพิ่มไฟล์ PDF

ในโฟลเดอร์ `papers` กด **Add file → Upload files** แล้วใส่ `papers/ชื่อไฟล์.pdf` ในคอลัมน์ link

## ไฟล์ในเว็บ

- `index.html` หน้าแรก
- `research.html` หน้างานวิจัย (อ่านข้อมูลจาก `publications.csv`)
- `papers/` ไฟล์ PDF บทความ
