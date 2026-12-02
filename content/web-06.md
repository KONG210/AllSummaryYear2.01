# L6 · Functions, OOP, DOM และ Events

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-06-quick) · [แบบฝึกบทนี้](#web-06-quiz)

**เป้าหมาย:** สร้างและใช้ฟังก์ชัน อธิบาย OOP และ HTML DOM แล้วใช้แนวคิดเหล่านี้จัดการหน้าเว็บด้วย JavaScript

อ้างอิง: Web_Lec6.pdf (70 หน้า) · เลขหน้าในชุดนี้นับตาม PDF

> ลำดับอ่านเป็นคำแนะนำแบ่งเวลา ไม่ใช่การคาดการณ์ข้อสอบ ขอบเขตสอบจริงยังไม่ทราบ

## 1. Function, first-class และ callback

**ลำดับอ่าน: อ่านก่อน** · Web_Lec6.pdf · PDF หน้า 3–22

ฟังก์ชันรวบโค้ดที่ใช้ซ้ำ รับ parameter และคืนค่าด้วย return ได้ JavaScript ให้ฟังก์ชันเป็นค่า จึงเก็บในตัวแปรหรือโครงสร้างข้อมูล ส่งเป็น argument และคืนจากฟังก์ชันอื่นได้

- Arrow function เป็นไวยากรณ์เขียนฟังก์ชันสั้น ๆ
- Higher-order function รับฟังก์ชันหรือคืนฟังก์ชัน ตัวอย่างใช้ filter รับเงื่อนไข
- Callback คือฟังก์ชันที่ส่งให้ส่วนอื่นเรียก เช่น เงื่อนไขใน filter

> 📌 **Callback:** ฟังก์ชันที่ส่งเป็น argument เพื่อให้โค้ดส่วนรับเรียก

> ⭐ **จุดแยกให้ได้:** Callback เป็นบทบาทของฟังก์ชันที่ถูกส่งไป ส่วน higher-order function เป็นฟังก์ชันที่รับหรือคืนฟังก์ชัน

### ลองตอบด้วยตนเอง

<details>
<summary>บอกสองวิธีที่แสดงว่าฟังก์ชันเป็น first-class</summary>
<p>ตัวอย่างเช่น เก็บในตัวแปรและส่งเป็น argument</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 3–22</small></p>
</details>

<details>
<summary>ใน array.filter(fn) ส่วนไหนคือ callback</summary>
<p>fn คือฟังก์ชันที่ filter เรียกเพื่อตรวจสมาชิก</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 3–22</small></p>
</details>

<details>
<summary>ฟังก์ชันที่คืนอีกฟังก์ชันจัดเป็นอะไร</summary>
<p>Higher-order function</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 3–22</small></p>
</details>

## 2. Scope, lifetime และ closure

**ลำดับอ่าน: อ่านก่อน** · Web_Lec6.pdf · PDF หน้า 23–30

Scope บอกว่าตรงไหนเข้าถึงตัวแปรได้ ส่วน lifetime บอกว่าตัวแปรอยู่ในช่วงใด let กับ const เป็น block-scoped ส่วน var ขึ้นกับฟังก์ชันที่ใกล้ที่สุดหรือ global เมื่ออยู่นอกฟังก์ชัน Closure ช่วยให้ฟังก์ชันที่คืนออกมายังอ้างตัวแปรจากบริบทรอบนอกได้

- ชื่อตัวแปร local อาจบังชื่อ global ในขอบเขตของมัน
- สไลด์แนะนำใช้ขอบเขตเล็กเท่าที่จำเป็น
- ตัวอย่าง displayFullname คืนฟังก์ชันที่ยังอ้าง name ได้

> 📌 **Closure:** ฟังก์ชันพร้อมการอ้างอิงตัวแปรจากบริบทภายนอก

> ⭐ **จุดแยกให้ได้:** ดูชนิดตัวประกาศก่อนตอบว่าอ่านค่าหลังจบ block ได้หรือไม่

### ลองตอบด้วยตนเอง

<details>
<summary>let ใน block อ่านจากนอก block ได้หรือไม่</summary>
<p>ตัวแปรนั้นอยู่ใน block จึงอ่านจากนอก block โดยใช้ชื่อนั้นไม่ได้</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 23–30</small></p>
</details>

<details>
<summary>var ที่ประกาศใน if ภายในฟังก์ชัน มี scope ระดับใด</summary>
<p>ระดับฟังก์ชัน</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 23–30</small></p>
</details>

<details>
<summary>เหตุใดฟังก์ชันที่คืนจาก displayFullname ยังเห็น name</summary>
<p>เพราะ closure รักษาการอ้างถึง name จากบริบทเดิม</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 23–30</small></p>
</details>

## 3. Constructor, class และ inheritance

**ลำดับอ่าน: อ่านต่อ** · Web_Lec6.pdf · PDF หน้า 10–13, 31–42

Class เป็นแบบของ object ส่วน object เป็น instance ที่มีค่าของตัวเอง สไลด์แสดงทั้ง constructor function ที่เรียกด้วย new และ class ที่มี constructor สำหรับค่าเริ่มต้น เมื่อสืบทอดด้วย extends ใช้ super เพื่อเรียก constructor ของคลาสแม่ และเพิ่มหรือปรับพฤติกรรมในคลาสลูก

- this ใช้อ้าง instance ขณะกำหนด property หรือเรียก method
- คลาสลูกใช้ความสามารถจากคลาสแม่และมีรายละเอียดเฉพาะตัวได้
- ตัวอย่างเปรียบเทียบ Instructor กับ UnivInstructor

> 📌 **Inheritance:** การสืบทอดส่วนที่ใช้ร่วมกันจาก superclass ไปยัง subclass

> ⭐ **จุดแยกให้ได้:** class คือแบบ ส่วนค่าที่เก็บของแต่ละ instance เป็นข้อมูลของ object

### ลองตอบด้วยตนเอง

<details>
<summary>สร้าง instance ใหม่ด้วย keyword ใด</summary>
<p>new</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 10–13, 31–42</small></p>
</details>

<details>
<summary>subclass ประกาศการสืบทอดด้วยอะไร</summary>
<p>extends</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 10–13, 31–42</small></p>
</details>

<details>
<summary>super(...) ใน constructor ของคลาสลูกทำอะไร</summary>
<p>เรียก constructor ของคลาสแม่เพื่อเริ่มต้นส่วนที่สืบทอด</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 10–13, 31–42</small></p>
</details>

## 4. DOM tree, การเลือก element และ events

**ลำดับอ่าน: อ่านก่อน** · Web_Lec6.pdf · PDF หน้า 43–69

DOM แทนเอกสาร HTML เป็น tree ของ node ที่สคริปต์เข้าถึงและแก้ได้ getElementById เลือกตาม ID, querySelector คืน element แรก และ querySelectorAll คืนรายการที่ตรง selector สไลด์ใช้ events เชื่อมการกระทำของผู้ใช้กับ handler

- Document, element, attribute และ text เป็นชนิด node ในภาพสไลด์
- createElement, createTextNode และ appendChild ใช้สร้างและเพิ่ม ส่วน removeChild ใช้เอาลูกออก
- textContent ใช้อ่านหรือแก้ข้อความ setAttribute เปลี่ยน attribute และ addEventListener ผูกตัวรับ event

> 📌 **DOM:** แบบจำลองเอกสารเป็นต้นไม้ที่ใช้เข้าถึงและแก้เนื้อหาและโครงสร้าง

> ⭐ **จุดแยกให้ได้:** querySelector รับ CSS selector ส่วน getElementById รับค่า ID โดยไม่ใส่ #

### ลองตอบด้วยตนเอง

<details>
<summary>ถ้าต้องการทุก element ที่ตรง .item ใช้วิธีใด</summary>
<p>document.querySelectorAll(".item")</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 43–69</small></p>
</details>

<details>
<summary>Child node จะถูกลบด้วย method ใดในตัวอย่าง</summary>
<p>removeChild() โดยเรียกจาก parent ของ node</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 43–69</small></p>
</details>

<details>
<summary>event handler มีบทบาทอะไร</summary>
<p>เป็นฟังก์ชันที่ทำงานเมื่อเหตุการณ์ เช่น click เกิดขึ้น</p>
<p><small>อ้างอิง: Web_Lec6.pdf · PDF หน้า 43–69</small></p>
</details>

## ทวนจบแล้วไปต่อ

[กลับหน้าแผนอ่าน](#web-review) · [ทำแบบฝึกบทนี้](#web-06-quiz) · [ฝึกทฤษฎี 20/70 ข้อ](#exam:web-theory)
