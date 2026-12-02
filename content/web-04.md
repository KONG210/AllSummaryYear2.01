# L4 · Layout, Responsive Design และ Bootstrap

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-04-quick) · [แบบฝึกบทนี้](#web-04-quiz)

**เป้าหมาย:** สรุปเป้าหมายจากเนื้อหา จัด layout ด้วย CSS, ปรับหน้าตาม viewport และใช้ Bootstrap grid โดยหน้า 3 ระบุวัตถุประสงค์เรื่อง CSS พื้นฐาน

อ้างอิง: Web_Lec4.pdf (64 หน้า) · เลขหน้าในชุดนี้นับตาม PDF

> ลำดับอ่านเป็นคำแนะนำแบ่งเวลา ไม่ใช่การคาดการณ์ข้อสอบ ขอบเขตสอบจริงยังไม่ทราบ

## 1. Float layout และ Flexbox

**ลำดับอ่าน: อ่านต่อ** · Web_Lec4.pdf · PDF หน้า 13–32

บทนี้แสดงว่าหน้า HTML เดียวกันจัดหลายคอลัมน์ได้ด้วย CSS ตัวอย่าง float ให้คอลัมน์ลอยและใช้ clear จัดขอบเขตการไหล ส่วน Flexbox เริ่มจาก display: flex บน container ทำให้ลูกโดยตรงเป็น flex items

- flex-direction เลือกแนว row หรือ column
- flex-wrap ให้ items ขึ้นบรรทัดใหม่เมื่อพื้นที่ไม่พอ
- justify-content จัดวาง items ตามแกนหลัก

> 📌 **Flex items:** ลูกโดยตรงของ flex container

> ⭐ **จุดแยกให้ได้:** ตั้ง display: flex บน parent ของกล่องที่จะจัด

### ลองตอบด้วยตนเอง

<details>
<summary>display: flex ต้องตั้งที่ไหนเพื่อจัดลูกโดยตรง</summary>
<p>ที่ flex container หรือ parent</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 13–32</small></p>
</details>

<details>
<summary>property ใดให้ flex items ขึ้นแถวเมื่อที่ไม่พอ</summary>
<p>flex-wrap</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 13–32</small></p>
</details>

<details>
<summary>ถ้าเปลี่ยน flex-direction จาก row เป็น column แกนหลักเปลี่ยนอย่างไร</summary>
<p>เปลี่ยนจากแนวนอนเป็นแนวตั้งในตัวอย่าง</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 13–32</small></p>
</details>

## 2. Responsive Web Design และ media query

**ลำดับอ่าน: อ่านก่อน** · Web_Lec4.pdf · PDF หน้า 33–45

Responsive Web Design ปรับ layout ให้เหมาะกับขนาดหน้าจอด้วย CSS และ media query ใช้เงื่อนไขความกว้าง ความสูง หรือแนวตั้ง–แนวนอนเพื่อเปิดใช้ชุดกฎต่างกัน บทนี้กำหนด viewport ให้ตรงกับความกว้างอุปกรณ์

- @media ใช้ครอบกฎที่ทำงานเมื่อเข้าเงื่อนไข
- meta viewport อยู่ใน &lt;head&gt; ตัวอย่างใช้ width=device-width, initial-scale=1.0
- ทดลองย่อ–ขยายหน้าจอเพื่อตรวจว่าคอลัมน์หรือส่วนเนื้อหาปรับตามเงื่อนไข

> 📌 **Viewport:** พื้นที่ของหน้าเว็บที่ผู้ใช้มองเห็น

> ⭐ **จุดแยกให้ได้:** viewport คือพื้นที่มองเห็น ส่วน breakpoint คือค่าที่ใช้ตัดสินว่าใช้กฎใด

### ลองตอบด้วยตนเอง

<details>
<summary>meta viewport อยู่ในส่วนไหน</summary>
<p>&lt;head&gt;</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 33–45</small></p>
</details>

<details>
<summary>ค่า width=device-width บอกเบราว์เซอร์อะไร</summary>
<p>ให้ความกว้าง viewport สอดคล้องกับความกว้างอุปกรณ์</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 33–45</small></p>
</details>

<details>
<summary>CSS ส่วนใดเลือกกฎตามความกว้าง</summary>
<p>Media query เช่น @media ที่ใช้เงื่อนไขความกว้าง</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 33–45</small></p>
</details>

## 3. Bootstrap grid และ breakpoint

**ลำดับอ่าน: อ่านต่อ** · Web_Lec4.pdf · PDF หน้า 46–63

Bootstrap เป็น CSS framework ที่ให้คลาส layout และคอมโพเนนต์สำเร็จรูป Grid ตัวอย่างวาง container → row → columns แบ่งได้ 12 หน่วยต่อแถว และเลือกคลาสขนาดตาม breakpoint เพื่อให้หน้าเปลี่ยนจากหลายคอลัมน์เป็นเรียงแนวตั้ง

- .container จำกัด max-width ตาม breakpoint ส่วน .container-fluid กว้างเต็มทุก breakpoint
- .container-{breakpoint} กว้างเต็มจนถึง breakpoint ที่กำหนด
- ตัวอย่างตั้งคลาส grid และนำ Card มาจัดแสดงในคอลัมน์

> 📌 **Bootstrap grid:** ระบบจัดแถวและคอลัมน์แบบ responsive ที่คิดความกว้างบนฐาน 12 ช่อง

> ⭐ **จุดแยกให้ได้:** เลขใน col-sm-* หมายถึงจำนวนช่องใน grid และ sm เป็นเงื่อนไขขนาด ไม่ใช่เลขพิกเซล

### ลองตอบด้วยตนเอง

<details>
<summary>Bootstrap grid มาตรฐานแบ่งกี่หน่วย</summary>
<p>12 หน่วยต่อแถว</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 46–63</small></p>
</details>

<details>
<summary>คลาส container ใดกว้างเต็มทุก breakpoint</summary>
<p>.container-fluid</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 46–63</small></p>
</details>

<details>
<summary>ลำดับองค์ประกอบจากชั้นนอกเข้าชั้นในคืออะไร</summary>
<p>container → row → columns</p>
<p><small>อ้างอิง: Web_Lec4.pdf · PDF หน้า 46–63</small></p>
</details>

## ทวนจบแล้วไปต่อ

[กลับหน้าแผนอ่าน](#web-review) · [ทำแบบฝึกบทนี้](#web-04-quiz) · [ฝึกทฤษฎี 20/70 ข้อ](#exam:web-theory)
