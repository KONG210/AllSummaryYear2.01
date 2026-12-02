# L14 · สรุปก่อนสอบ

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [สรุปก่อนสอบ](#web-14-quick) · [แบบฝึกบทนี้](#web-14-quiz)

## 1. Components, props และ lifting state up

ถ้าต้องให้ลูกหลายตัวเห็นสถานะเดียวกัน ให้หาพ่อแม่ร่วมที่ควรเป็นเจ้าของ state

- **Lifting state up:** ย้าย state ที่ต้องใช้ร่วมกันขึ้นไปไว้ใน parent แล้วส่งข้อมูลลงผ่าน props
- ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 3–30

## 2. Virtual DOM, one-way binding และ rendering

Virtual DOM เป็นภาพแทนสำหรับเปรียบเทียบ ส่วน real DOM คือ tree ที่ browser ใช้กับหน้าจริง

- **Reconciliation:** กระบวนการตัดสินใจว่าจะปรับ real DOM อย่างไรจากความต่างที่พบ
- ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 34–48

## 3. JSX, function/class component และ props

ใช้ expression ภายใน {} ใน JSX และอ่าน props ตามรูปแบบ component ที่เขียน

- **JSX:** รูปแบบไวยากรณ์ที่ให้เขียน markup คล้าย HTML ใน JavaScript
- ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 49–64

## 4. State, lifecycle และ event handling

ส่งฟังก์ชันให้ onClick ตามตัวอย่าง หากผูก this ใน class ให้ดูตัวอย่าง bind หรือ arrow function

- **State:** ข้อมูลภายใน component ที่อัปเดตเพื่อให้ UI เปลี่ยนตามได้
- ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 65–83

## 5. Lists, keys และ controlled forms

อย่าสลับ key ที่บอกตัวตนรายการกับ name ที่บอกช่องของฟอร์ม

- **Controlled input:** ช่องฟอร์มที่ค่าแสดงผลผูกกับ React state และอัปเดตผ่าน handler
- ITDS241-Lecture14-Introduction to React1_261122_191720.pdf · PDF หน้า 84–98

