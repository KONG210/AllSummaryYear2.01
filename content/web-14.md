# L14 · Introduction to React 1

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-14-quick) · [แบบฝึกบทนี้](#web-14-quiz)

**เป้าหมาย:** อธิบายแนวคิด React และสร้างเว็บพื้นฐานด้วย components, state, events, lists และ forms

อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf (100 หน้า) · เลขหน้าในชุดนี้นับตาม PDF

> ลำดับอ่านเป็นคำแนะนำแบ่งเวลา ไม่ใช่การคาดการณ์ข้อสอบ ขอบเขตสอบจริงยังไม่ทราบ

## 1. Components, props และ lifting state up

**ลำดับอ่าน: อ่านก่อน** · ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 3–30

ตัวอย่าง Tic Tac Toe แบ่ง UI เป็น components เช่น Game, Board และ Square เมื่อหลาย Square ต้องใช้ข้อมูลร่วมกัน ให้ Board เป็นเจ้าของ state ส่งค่าและ callback ลงไปเป็น props แล้วรับเหตุการณ์กลับผ่านการเรียก callback

- ในตัวอย่าง class หรือ function component ใช้สร้างส่วนย่อยของ UI
- Board จัดการตำแหน่งที่กด การผลัด X/O และตรวจผู้ชนะตาม flow
- ข้อมูลไหลลงเป็น props ส่วน callback ให้ลูกขอให้ parent เปลี่ยน state

> 📌 **Lifting state up:** ย้าย state ที่ต้องใช้ร่วมกันขึ้นไปไว้ใน parent แล้วส่งข้อมูลลงผ่าน props

> ⭐ **จุดแยกให้ได้:** ถ้าต้องให้ลูกหลายตัวเห็นสถานะเดียวกัน ให้หาพ่อแม่ร่วมที่ควรเป็นเจ้าของ state

### ลองตอบด้วยตนเอง

<details>
<summary>เมื่อหลาย Square ต้องอ่านข้อมูลกระดานเดียวกัน ควรเก็บที่ไหนตามตัวอย่าง</summary>
<p>Board ซึ่งเป็น parent ที่จัดการ shared state</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 3–30</small></p>
</details>

<details>
<summary>Square เปลี่ยน state ของ Board ผ่านอะไร</summary>
<p>เรียก callback ที่ Board ส่งมาเป็น prop</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 3–30</small></p>
</details>

<details>
<summary>props เดินทางทิศไหนในตัวอย่าง</summary>
<p>จาก parent ไป child</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 3–30</small></p>
</details>

## 2. Virtual DOM, one-way binding และ rendering

**ลำดับอ่าน: อ่านก่อน** · ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 34–48

React อธิบายการอัปเดต UI โดยสร้างภาพแทน UI ใหม่เมื่อ props หรือ state เปลี่ยน เปรียบเทียบกับ Virtual DOM ก่อนหน้า แล้ว reconcile เพื่อปรับ real DOM เฉพาะส่วนที่เปลี่ยน ข้อมูลไหลจาก parent ลง child เป็นหลัก

- reconciliation ใช้ความต่างเพื่อเพิ่ม ลบ หรืออัปเดต element
- Client-side rendering ให้ browser รัน JavaScript แล้วเติม UI
- Server-side rendering สร้างผล render เบื้องต้นที่ server ตามคำอธิบายในบท

> 📌 **Reconciliation:** กระบวนการตัดสินใจว่าจะปรับ real DOM อย่างไรจากความต่างที่พบ

> ⭐ **จุดแยกให้ได้:** Virtual DOM เป็นภาพแทนสำหรับเปรียบเทียบ ส่วน real DOM คือ tree ที่ browser ใช้กับหน้าจริง

### ลองตอบด้วยตนเอง

<details>
<summary>Virtual DOM เปลี่ยนแล้วทุก node จริงต้องถูกสร้างใหม่หรือไม่</summary>
<p>React ปรับส่วนที่ต่างตามกระบวนการ reconciliation</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 34–48</small></p>
</details>

<details>
<summary>One-way data binding ที่สไลด์สรุปไหลจากไหนไปไหน</summary>
<p>Parent → child</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 34–48</small></p>
</details>

<details>
<summary>CSR กับ SSR ต่างกันที่จุดใด</summary>
<p>ตำแหน่งที่ render UI เบื้องต้น คือ browser สำหรับ CSR และ server สำหรับ SSR</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 34–48</small></p>
</details>

## 3. JSX, function/class component และ props

**ลำดับอ่าน: อ่านก่อน** · ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 49–64

JSX เป็นไวยากรณ์ที่ให้เขียนส่วนแสดงผลสไตล์ HTML ใน JavaScript ใช้ปีกกาเพื่อแทรก expression และใช้ React.createElement แทน JSX ได้ Components ประกอบกันเป็น UI และรับข้อมูลผ่าน props

- สไลด์ยกทั้ง function และ class components
- function component รับ props เป็น argument ส่วน class อ่านผ่าน this.props
- การ render ตัวอย่างใช้ ReactDOM.createRoot(...).render(...) เพื่อนำ element ไปวางใน root ของหน้า

> 📌 **JSX:** รูปแบบไวยากรณ์ที่ให้เขียน markup คล้าย HTML ใน JavaScript

> ⭐ **จุดแยกให้ได้:** ใช้ expression ภายใน {} ใน JSX และอ่าน props ตามรูปแบบ component ที่เขียน

### ลองตอบด้วยตนเอง

<details>
<summary>จะฝัง JavaScript expression ใน JSX ใช้อะไร</summary>
<p>ปีกกา {}</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 49–64</small></p>
</details>

<details>
<summary>JSX เขียนเป็นอะไรแทนได้ตามสไลด์</summary>
<p>React.createElement(...)</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 49–64</small></p>
</details>

<details>
<summary>class component อ่าน props ผ่านอะไร</summary>
<p>this.props</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 49–64</small></p>
</details>

## 4. State, lifecycle และ event handling

**ลำดับอ่าน: อ่านก่อน** · ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 65–83

State เก็บข้อมูลที่เปลี่ยนได้ของ component ตัวอย่าง class ใช้ this.setState เพื่ออัปเดตข้อมูลและให้ component แสดงผลตามค่าใหม่ บทเรียนแบ่ง lifecycle เป็น initial, mounting, updating และ unmounting พร้อมตัวอย่างนาฬิกาที่เริ่มและหยุด timer ตามจังหวะของ component

- componentDidMount ตั้ง interval หลัง mount และ componentWillUnmount ล้าง interval
- componentDidUpdate ใช้หลังการอัปเดตตามรายการในสไลด์
- React events เขียนชื่อแบบ camelCase เช่น onClick และส่งฟังก์ชัน handler ใน JSX

> 📌 **State:** ข้อมูลภายใน component ที่อัปเดตเพื่อให้ UI เปลี่ยนตามได้

> ⭐ **จุดแยกให้ได้:** ส่งฟังก์ชันให้ onClick ตามตัวอย่าง หากผูก this ใน class ให้ดูตัวอย่าง bind หรือ arrow function

### ลองตอบด้วยตนเอง

<details>
<summary>ตัวอย่าง DateClock ตั้งและล้าง interval ใน method ใด</summary>
<p>ตั้งใน componentDidMount และล้างใน componentWillUnmount</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 65–83</small></p>
</details>

<details>
<summary>จะเรียก method ใดเพื่ออัปเดต state ใน class ตัวอย่าง</summary>
<p>this.setState(...)</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 65–83</small></p>
</details>

<details>
<summary>ชื่อ event click ใน JSX เขียนแบบใด</summary>
<p>onClick</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 65–83</small></p>
</details>

## 5. Lists, keys และ controlled forms

**ลำดับอ่าน: อ่านก่อน** · ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 84–98

React ใช้ map แปลง array เป็นรายการ UI และให้ key กับแต่ละรายการเพื่อช่วยติดตามการเปลี่ยนแปลง Controlled input อ่านค่าจาก state และให้ onChange อัปเดต state เมื่อผู้ใช้แก้ ส่วน uncontrolled ในสไลด์คล้ายฟอร์ม HTML ปกติ

- กำหนด key ที่จุดสร้างรายการใน map ตามตัวอย่าง
- Controlled form เชื่อม value กับ state และจับ onChange
- หลายช่องใช้ name ช่วยเลือกคีย์ state ที่ต้องอัปเดต

> 📌 **Controlled input:** ช่องฟอร์มที่ค่าแสดงผลผูกกับ React state และอัปเดตผ่าน handler

> ⭐ **จุดแยกให้ได้:** อย่าสลับ key ที่บอกตัวตนรายการกับ name ที่บอกช่องของฟอร์ม

### ลองตอบด้วยตนเอง

<details>
<summary>key ช่วย React ติดตามอะไร</summary>
<p>รายการใดเปลี่ยน ถูกเพิ่ม หรือถูกลบ</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 84–98</small></p>
</details>

<details>
<summary>controlled text input รับค่าและอัปเดต state ผ่านอะไร</summary>
<p>value อ่านจาก state และ onChange เปลี่ยน state</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 84–98</small></p>
</details>

<details>
<summary>เมื่อหลาย input ใช้ handler ร่วมกัน ชื่อช่องมาจากอะไร</summary>
<p>name ของ input ที่ทำให้ handler เลือกคีย์ state ได้</p>
<p><small>อ้างอิง: ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 84–98</small></p>
</details>

## ทวนจบแล้วไปต่อ

[กลับหน้าแผนอ่าน](#web-review) · [ทำแบบฝึกบทนี้](#web-14-quiz) · [ฝึกทฤษฎี 20/70 ข้อ](#exam:web-theory)
