# L6 · สรุปก่อนสอบ

## 🧠 ต้องเข้าใจ
- **Functions:** First-Class (เก็บในตัวแปร/ส่ง/คืนได้), Higher-Order (รับหรือคืนฟังก์ชัน เช่น `.map()`, `.filter()`), Callback (ส่งให้เรียกทีหลัง เช่น `setTimeout(greet, 2000)`)
- **Scope & Closure:** `let`/`const` = block scope, `var` = function/global scope, `<script type="module">` = module scope · **Closure** คือฟังก์ชันที่จำค่าตัวแปรจาก scope นอกได้แม้ฟังก์ชันแม่จบไปแล้ว
- **OOP ใน JS:** `class` ต้องประกาศก่อน `new`; สืบทอดด้วย `extends` และต้องเรียก `super(...)` ใน `constructor` ของ subclass
- **DOM:** หน้า HTML คือต้นไม้ของ Nodes (`Document`, `Element`, `Text`, `Attribute`, `Comment`)
- **Events:** ใช้ `addEventListener("click", fn)` แยก JS ออกจาก HTML

## 📌 Syntax ที่ต้องเขียนได้

```js
// Arrow Function
const sum = (a, b) => a + b;
const greet = () => alert("Hello!");

// Class & Inheritance
class UnivInstructor extends Instructor {
  constructor(first, last, subj, univ) {
    super(first, last, subj);
    this.university = univ;
  }
  getUniversity() { return this.university; }
}
const aj = new UnivInstructor("Jidapa", "K.", ["JS"], "Mahidol");

// DOM: สร้าง / ลบ / แก้ Attribute / ดัก Event
const p = document.createElement("p");
p.appendChild(document.createTextNode("Second"));
document.getElementById("div_demo").appendChild(p);

parentEl.removeChild(childEl);
el.setAttribute("class", "colors");
el.addEventListener("click", handleClick);
```

## ⭐ ต้องจำ
| หัวข้อ | สิ่งที่ต้องจำ |
|---|---|
| `getElementById` vs `querySelector` | รับชื่อ `id` ตรง ๆ vs รับ **CSS selector** (`#id`, `.class`) คืนตัวแรก |
| `getElementsByClassName` / `TagName` / `querySelectorAll` | คืนค่าเป็นคอลเลกชัน (NodeList / คล้าย Array) ต้องวนลูปหรือระบุ `[index]` |
| `innerHTML` vs `textContent` | ตีความแท็ก HTML ข้างใน vs ข้อความล้วน ๆ |
| สร้าง Node 3 ขั้นตอน | `createElement()` → `createTextNode()` → `appendChild()` |
| Mouse Events | `onmouseover` (เข้า), `onmouseout` (ออก), `onmousedown` (กดลง), `onmouseup` (ปล่อย) |

## ⚠️ มักสับสน
- ใส่ `()` หลังชื่อฟังก์ชันใน `addEventListener("click", fn())` → ฟังก์ชันจะรันทันทีตอนโหลดหน้า ไม่รอคลิก (ที่ถูกคือ `addEventListener("click", fn)`)
- ใส่ `"onclick"` ใน `addEventListener` → ผิด! ต้องตัด `on` ออกเป็น `"click"`
- ใช้ `super()` หลัง `this.prop = ...` หรือลืม `super()` ใน subclass constructor → ReferenceError
- ใช้ `document.querySelector("div_content")` โดยลืม `#` หรือ `.` หน้าชื่อ id/class → หาไม่เจอ (`null`)
