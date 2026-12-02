# L3 · CSS Selectors และ Cascade

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-03-quick) · [แบบฝึกบทนี้](#web-03-quiz)

**เป้าหมาย:** เขียน CSS ด้วย selector, property และ value ประยุกต์ style sheet กับ HTML และอธิบายกฎที่ชนะเมื่อประกาศชนกัน

อ้างอิง: Web_Lec3.pdf (56 หน้า) · เลขหน้าในชุดนี้นับตาม PDF

> ลำดับอ่านเป็นคำแนะนำแบ่งเวลา ไม่ใช่การคาดการณ์ข้อสอบ ขอบเขตสอบจริงยังไม่ทราบ

## 1. Selector และ specificity

**ลำดับอ่าน: อ่านก่อน** · Web_Lec3.pdf · PDF หน้า 5–23

CSS เขียนเป็น selector กับชุดคำประกาศ property: value กฎอาจเลือก element, .class, #id, ทุก element ด้วย * หรือเลือกตามสถานะเช่น :hover เมื่อกฎชนกันในเงื่อนไขเดียวกัน ตัวอย่างให้ ID ชนะ class และ class ชนะ element

- เครื่องหมาย comma รวมหลาย selector ให้ใช้กฎเดียวกัน
- ช่องว่างระหว่าง selector ใช้เลือก descendant
- เมื่อ specificity เท่ากัน กฎที่ประกาศทีหลังได้ใช้

> 📌 **Specificity:** น้ำหนักของ selector เมื่อหลายกฎตั้ง property เดียวกันให้ element เดียว

> ⭐ **จุดแยกให้ได้:** .notice เลือก class ส่วน #notice เลือก id

### ลองตอบด้วยตนเอง

<details>
<summary>ระหว่าง #header3, .style_h1 และ h1 ในตัวอย่าง อะไรชนะเมื่อ match ทั้งหมด</summary>
<p>#header3 เพราะ ID มี specificity สูงกว่า</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 5–23</small></p>
</details>

<details>
<summary>ถ้า h1 สองกฎตั้งพื้นหลังต่างกัน และเงื่อนไขอื่นเท่ากัน กฎไหนชนะ</summary>
<p>กฎ h1 ที่ประกาศทีหลัง</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 5–23</small></p>
</details>

<details>
<summary>p.note ใช้เลือกอะไร</summary>
<p>เลือก &lt;p&gt; ที่มี class note</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 5–23</small></p>
</details>

## 2. External, Internal, Inline และลำดับ Cascade

**ลำดับอ่าน: อ่านก่อน** · Web_Lec3.pdf · PDF หน้า 24–38

External นำ CSS เข้าโดย &lt;link&gt; ภายใน &lt;head&gt; ส่วน internal ใช้ &lt;style&gt; และ inline เขียนใน style attribute ของ element ตัวอย่างสไลด์ให้ inline ชนะ และแสดงว่าระหว่าง internal กับ external ที่น้ำหนักเท่ากัน ลำดับที่ประกาศเป็นตัวตัดสิน

- External แชร์กฎให้หลาย HTML ได้
- เบราว์เซอร์มีค่าเริ่มต้นเมื่อไม่มีกฎมาแทน
- PDF หน้า 35 แสดงตัวอย่าง internal หลัง external ส่วนหน้า 36 สลับลำดับ

> 📌 **Inline CSS:** กฎ CSS ใน style attribute ของ element

> ⭐ **จุดแยกให้ได้:** กฎสั้น ๆ ในหน้า 35 เป็นผลของตัวอย่าง ให้ใช้หน้า 36 ประกอบเมื่อเจอคำถามเรื่องลำดับ internal กับ external

### ลองตอบด้วยตนเอง

<details>
<summary>อยากใช้ไฟล์ CSS เดียวกับหลายหน้า ควรใช้วิธีใด</summary>
<p>External CSS ด้วย &lt;link&gt;</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 24–38</small></p>
</details>

<details>
<summary>ถ้ากฎ internal กับ external specificity เท่ากัน และ external มาทีหลัง ใครชนะ</summary>
<p>External ที่มาทีหลัง ตามเงื่อนไขตัวอย่างหน้า 36</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 24–38</small></p>
</details>

<details>
<summary>&lt;style&gt; กับ style="…" ใช้ต่างกันอย่างไร</summary>
<p>&lt;style&gt; ประกาศ internal stylesheet ส่วน attribute เป็น inline ของ element นั้น</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 24–38</small></p>
</details>

## 3. Box model, หน่วย และ float/clear

**ลำดับอ่าน: อ่านต่อ** · Web_Lec3.pdf · PDF หน้า 39–55

จากในออกนอกกล่อง CSS ประกอบด้วย content, padding, border และ margin เลือกหน่วยความยาวคงที่เช่น px หรือหน่วยสัมพัทธ์เช่น em, rem และ % การใช้ float ในตัวอย่างทำให้กล่องลอยไปด้านข้าง และ clear คุมการไหลต่อรอบกล่องลอย

- padding อยู่ข้างใน border ส่วน margin เว้นด้านนอก
- border shorthand ในสไลด์รวม width, style และ color
- font-family เรียงฟอนต์สำรอง ส่วน navigation bar ตัวอย่างปรับจากรายการลิงก์

> 📌 **Box model:** content → padding → border → margin

> ⭐ **จุดแยกให้ได้:** อย่าสลับ padding กับ margin และดูว่า clear เคลียร์ด้านใด

### ลองตอบด้วยตนเอง

<details>
<summary>ช่องว่างระหว่างเนื้อหากับขอบคืออะไร</summary>
<p>padding</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 39–55</small></p>
</details>

<details>
<summary>หน่วย % อยู่ในกลุ่มไหน</summary>
<p>Relative length unit</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 39–55</small></p>
</details>

<details>
<summary>float กับ clear ทำหน้าที่อย่างไร</summary>
<p>float ลอยกล่องไปด้านข้าง ส่วน clear ระบุด้านที่ส่วนถัดไปจะไม่ไหลข้างกล่องลอย</p>
<p><small>อ้างอิง: Web_Lec3.pdf · PDF หน้า 39–55</small></p>
</details>

## ทวนจบแล้วไปต่อ

[กลับหน้าแผนอ่าน](#web-review) · [ทำแบบฝึกบทนี้](#web-03-quiz) · [ฝึกทฤษฎี 20/70 ข้อ](#exam:web-theory)
