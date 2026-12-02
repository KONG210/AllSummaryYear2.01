# L2 · สื่อ ฟอร์ม และ Semantic HTML

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-02-quick) · [แบบฝึกบทนี้](#web-02-quiz)

**เป้าหมาย:** ใช้สื่อ HTML อธิบายองค์ประกอบและการตรวจค่าฟอร์ม และจัดโครงหน้าเว็บด้วย semantic elements

อ้างอิง: Web_Lec2.pdf (63 หน้า) · เลขหน้าในชุดนี้นับตาม PDF

> ลำดับอ่านเป็นคำแนะนำแบ่งเวลา ไม่ใช่การคาดการณ์ข้อสอบ ขอบเขตสอบจริงยังไม่ทราบ

## 1. Audio, Video และ YouTube

**ลำดับอ่าน: เก็บรายละเอียดเมื่อมีเวลา** · Web_Lec2.pdf · PDF หน้า 10–13

สไลด์ใช้ &lt;audio&gt; และ &lt;video&gt; เพื่อเล่นสื่อ และใช้ &lt;iframe&gt; ฝังวิดีโอ YouTube ในหน้าเว็บ การกำหนด source ช่วยบอกไฟล์ที่เบราว์เซอร์จะใช้ และ controls ช่วยให้ผู้ใช้สั่งเล่นหรือหยุด

- &lt;source&gt; ระบุแหล่งและชนิดสื่อ
- ข้อความสำรองในตัวอย่างจะแสดงเมื่อเบราว์เซอร์ไม่รองรับแท็กสื่อ

> 📌 **controls:** attribute ที่ให้เบราว์เซอร์แสดงตัวควบคุมการเล่นสื่อ

> ⭐ **จุดแยกให้ได้:** สื่อที่ฝังจาก YouTube ในตัวอย่างใช้ &lt;iframe&gt;

### ลองตอบด้วยตนเอง

<details>
<summary>แท็กหลักสำหรับเสียงในหน้าเว็บคืออะไร</summary>
<p>&lt;audio&gt;</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 10–13</small></p>
</details>

<details>
<summary>สไลด์ฝัง YouTube ด้วยแท็กใด</summary>
<p>&lt;iframe&gt;</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 10–13</small></p>
</details>

<details>
<summary>controls มีผลกับผู้ใช้อย่างไร</summary>
<p>แสดงตัวควบคุมการเล่น</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 10–13</small></p>
</details>

## 2. องค์ประกอบและการตรวจค่าฟอร์ม

**ลำดับอ่าน: อ่านก่อน** · Web_Lec2.pdf · PDF หน้า 14–39

&lt;form&gt; รวมช่องรับข้อมูลก่อนส่งไปประมวลผล ช่อง input มีหลายชนิด เช่น text, password, radio, checkbox รวมถึงช่องที่กำหนดชนิดของข้อมูลได้ Browser ใช้ attribute อย่าง required และ pattern ตรวจข้อมูลก่อนยอมให้ส่ง

- radio ชื่อเดียวกันใช้เลือกหนึ่ง ส่วน checkbox ใช้เลือกได้หลายตัว
- &lt;textarea&gt; รับหลายบรรทัด &lt;select&gt; คู่กับ &lt;option&gt; &lt;fieldset&gt; คู่กับ &lt;legend&gt; สำหรับจัดกลุ่มและตั้งชื่อ
- required บังคับกรอก min/max จำกัดช่วง pattern ตรวจตามรูปแบบ และ title ช่วยอธิบาย pattern

> 📌 **pattern:** regular expression ที่ค่าของ input ต้องตรงตามรูปแบบ

> ⭐ **จุดแยกให้ได้:** placeholder เป็นข้อความบอกใบ้ ส่วน required เป็นเงื่อนไขว่าต้องกรอก

### ลองตอบด้วยตนเอง

<details>
<summary>radio กับ checkbox เหมาะกับการเลือกต่างกันอย่างไร</summary>
<p>radio ในกลุ่มเดียวกันเลือกได้หนึ่ง ส่วน checkbox ใช้เลือกได้หลายข้อ</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 14–39</small></p>
</details>

<details>
<summary>ใช้ attribute ใดบังคับให้ค่าเข้ารูปแบบ</summary>
<p>pattern</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 14–39</small></p>
</details>

<details>
<summary>แท็กไหนรับข้อความหลายบรรทัด</summary>
<p>&lt;textarea&gt;</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 14–39</small></p>
</details>

## 3. การส่งฟอร์มและ GET/POST

**ลำดับอ่าน: อ่านก่อน** · Web_Lec2.pdf · PDF หน้า 40–44

เมื่อกด submit เบราว์เซอร์ตรวจฟอร์ม ถ้าผ่านจึงส่งข้อมูลไปปลายทางใน action ตาม method ช่องที่ส่งใช้ name เป็นชื่อข้อมูล สไลด์แสดง GET แบบคู่ชื่อ–ค่าใน URL และ POST แบบข้อมูลใน request body

- action บอกปลายทาง method บอกวิธีส่ง
- การตรวจค่าก่อนส่งช่วยหยุดข้อมูลที่ไม่ผ่านเงื่อนไข
- เชื่อมต่อกับ Express ในบท 10 เพื่อดูว่าฝั่งเซิร์ฟเวอร์อ่านข้อมูลจากตรงไหน

> 📌 **action:** ปลายทางที่ฟอร์มจะส่งข้อมูล

> ⭐ **จุดแยกให้ได้:** POST ซ่อนข้อมูลจากแถบ URL ตามตัวอย่าง การส่งข้อมูลไปตรวจยังเกิดขึ้นทาง HTTP

### ลองตอบด้วยตนเอง

<details>
<summary>คู่ชื่อ–ค่าใน URL ของฟอร์มตัวอย่างมาจาก method ใด</summary>
<p>GET</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 40–44</small></p>
</details>

<details>
<summary>POST ของฟอร์มวางข้อมูลที่ใด</summary>
<p>ใน request body</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 40–44</small></p>
</details>

<details>
<summary>attribute ใดเป็นชื่อคีย์ที่ฝั่งเซิร์ฟเวอร์เห็น</summary>
<p>name</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 40–44</small></p>
</details>

## 4. Semantic elements และ layout

**ลำดับอ่าน: อ่านต่อ** · Web_Lec2.pdf · PDF หน้า 45–62

Semantic elements ให้ความหมายกับส่วนต่าง ๆ ของหน้า เช่น &lt;header&gt; เป็นส่วนหัว &lt;footer&gt; เป็นส่วนท้าย และ &lt;nav&gt; ใช้กับชุดลิงก์นำทาง ในตัวอย่าง HTML เดียวกัน CSS ทำให้ส่วนต่าง ๆ จัดวางเป็น layout ได้

- &lt;section&gt; เป็นส่วนเนื้อหาตามหัวข้อ ส่วน &lt;article&gt; เป็นเนื้อหาอิสระ เช่น บทความหรือโพสต์
- &lt;aside&gt; เป็นเนื้อหาที่เกี่ยวข้องกับเนื้อหาหลักโดยอ้อม
- &lt;article&gt; กับ &lt;section&gt; ซ้อนกันได้ทั้งสองทิศตามความหมาย

> 📌 **article:** ส่วนเนื้อหาที่เข้าใจได้ด้วยตนเอง

> ⭐ **จุดแยกให้ได้:** เลือก semantic tag ตามบทบาทของเนื้อหา แล้วใช้ CSS คุมตำแหน่ง

### ลองตอบด้วยตนเอง

<details>
<summary>ส่วนที่รวมลิงก์นำทางหลักควรใช้แท็กใด</summary>
<p>&lt;nav&gt;</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 45–62</small></p>
</details>

<details>
<summary>โพสต์ที่อ่านรู้เรื่องได้เมื่อแยกออกมาเหมาะกับ section หรือ article</summary>
<p>&lt;article&gt; เพราะเป็นเนื้อหาอิสระ</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 45–62</small></p>
</details>

<details>
<summary>section ซ้อนใน article ได้ไหม</summary>
<p>ได้ และ article ก็ซ้อนใน section ได้</p>
<p><small>อ้างอิง: Web_Lec2.pdf · PDF หน้า 45–62</small></p>
</details>

## ทวนจบแล้วไปต่อ

[กลับหน้าแผนอ่าน](#web-review) · [ทำแบบฝึกบทนี้](#web-02-quiz) · [ฝึกทฤษฎี 20/70 ข้อ](#exam:web-theory)
