# L6 · Object-Oriented Programming (OOP) in JavaScript & DOM

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#web-06-quiz) · [สรุปก่อนสอบ](#web-06-quick) · [ทบทวนทฤษฎี ITDS241](#web-review)

## ภาพรวมของบท

บทนี้แบ่งเป็น 2 แกนใหญ่ที่ทำให้เราเขียนเว็บแอปพลิเคชันจริงได้:
1. **Functions, Scope & OOP ใน JavaScript** — เขียนฟังก์ชันหลายรูปแบบ, เข้าใจ Scope / Closure, และสร้าง Class / Object / Inheritance
2. **Document Object Model (DOM) & Events** — ใช้ JS เข้าไปอ่าน สร้าง แก้ไข ลบ HTML elements และดักจับเหตุการณ์จากผู้ใช้ (เช่น คลิก เมาส์ คีย์บอร์ด)

**เป้าหมายของบท (Class Objectives)**
- สร้างและใช้งาน Function รูปแบบต่าง ๆ ใน JS ได้ (Arrow, Constructor, First-class, Higher-order, Callback)
- อธิบายแนวคิด Scope, Lifetime และ Closures ได้
- อธิบายและเขียนโค้ด OOP (`class`, `constructor`, `new`, `extends`, `super`) ใน JS ได้
- อธิบายโครงสร้างต้นไม้ของ HTML DOM และใช้ JS จัดการ element + event ได้

> 🔗 ภาพใหญ่: **Functions & OOP** ช่วยจัดระเบียบตรรกะของโปรแกรม → **DOM & Events** เป็นสะพานเชื่อมให้ตรรกะนั้นเข้าไปแก้หน้าเว็บและตอบสนองผู้ใช้ได้จริง

---

## 1. Functions ใน JavaScript

### 🔹 ทำไมต้องใช้ Function?
- **Code Reusability:** เขียนครั้งเดียว เรียกใช้ซ้ำได้หลายที่
- **Modularity:** แตกปัญหาใหญ่ให้เป็นส่วนย่อยที่จัดการง่าย
- **Code Organization:** จัดโครงสร้างโค้ดให้เป็นระเบียบ
- **Code Maintainability:** แก้ไขหรือซ่อมบั๊กเฉพาะจุดได้โดยไม่กระทบส่วนอื่น

ฟังก์ชันพื้นฐานมี 2 แบบ: **ไม่คืนค่า** (ไม่มี `return`) และ **คืนค่า** (มี `return`), และสามารถตั้ง **Default Parameter** ได้:
```js
function showMessageFromUser(from, text = "no message") {
  alert(from + ": " + text);
}
function sum(a, b) {
  return a + b;
}
```

### 🔹 Arrow Functions (เขียนแบบสั้น)

```js
let sum = (a, b) => a + b;                    // บรรทัดเดียว return ให้อัตโนมัติ
let sayHello = () => alert("Hello!");         // ไม่มี parameter
let subtract = (a, b) => {                    // หลายบรรทัด ต้องมี {} และ return
  let result = a - b;
  return result;
};
```

### 🔹 Constructor Functions

**คืออะไร?** ฟังก์ชันแม่แบบสำหรับสร้าง Object หลายตัวที่มี property ชุดเดียวกัน โดยเรียกผ่านคีย์เวิร์ด `new` และใช้ `this` อ้างถึง object ที่กำลังถูกสร้าง (ใช้ `this.` สำหรับ public และ `var`/`let` สำหรับ private)

```js
function Person(firstName, lastName, age) {
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.getInfo = function () {
    return this.firstName + " " + this.lastName + " Age is " + this.age;
  };
}
var person1 = new Person("Wudhichart", "Sawangphol", 30);
```

### 🔹 First-Class, Higher-Order และ Callback Functions

| ประเภท | ความหมาย | ตัวอย่างในสไลด์ |
|---|---|---|
| **First-Class Function** | ฟังก์ชันถูกปฏิบัติเหมือนตัวแปรทั่วไป: เก็บในตัวแปร (Anonymous function), ส่งเป็น argument, return ออกจากฟังก์ชันอื่น, หรือเก็บใน Array ได้ | `let myFuncs = [calculateArea];` |
| **Higher-Order Function** | ฟังก์ชันที่**รับฟังก์ชันอื่นเป็น argument** หรือ **return ฟังก์ชันออกมา** | `arr.map(calculateArea)`, `arr.filter(num => num % 2 === 0)` |
| **Callback Function** | ฟังก์ชันที่ส่งให้ API/ฟังก์ชันอื่นเรียกกลับเมื่อเกิดเหตุการณ์หรือทำงานแบบ **asynchronous** เสร็จ | `setTimeout(greet, 2000);` |

> ⭐ **จำง่าย ๆ:** First-Class = "ฟังก์ชันเป็นค่าตัวแปรได้", Higher-Order = "ฟังก์ชันที่รับ/คืนฟังก์ชัน", Callback = "ฟังก์ชันที่ฝากไว้ให้เรียกทีหลัง"

---

## 2. Scope, Lifetime และ Closures

### 🔹 Scope & Lifetime
- **`let` และ `const`** → **Block-scoped** (มองเห็นแค่ใน `{ ... }` ที่ประกาศ ถ้าเรียกนอก block จะได้ `ReferenceError`)
- **`var`** → **Function-scoped หรือ Global-scoped** (ทะลุ `if { ... }` ออกมาได้)
- **Global Scope vs Module Scope:** ตัวแปรใน `<script>` ปกติเป็น Global ข้ามแท็ก `<script>` ได้ แต่ `<script type="module">` จะมี **Module Scope** ของตัวเอง คนนอกเข้าถึงไม่ได้
- **Lifetime:** Global อยู่ตั้งแต่ประกาศจนปิดหน้าเว็บ · Local อยู่ตั้งแต่เรียกฟังก์ชันจนฟังก์ชันทำงานจบ *(ถ้าชื่อซ้ำกัน ตัวแปร Local จะถูกเลือกใช้ก่อน)*

### 🔹 Closures

> 📌 **Closure:** คือฟังก์ชันที่พ่วงมากับการจดจำ reference ของตัวแปรที่ประกาศอยู่นอกตัวมัน ทำให้ฟังก์ชันลูกยังเข้าถึงตัวแปรของฟังก์ชันแม่ได้ แม้ฟังก์ชันแม่จะทำงานจบไปแล้ว

```js
function displayFullname(name) {
  return () => console.log(name); // จดจำค่า name ไว้ใน closure
}
const printFullname = displayFullname("Wudhichart Sawangphol");
printFullname(); // พิมพ์ "Wudhichart Sawangphol"
```

---

## 3. Object-Oriented Programming (OOP) ใน JavaScript

### 🔹 Class และ Object
- **Class** = แม่แบบ (Template/Model) ประกอบด้วย **Properties** (ข้อมูล) และ **Methods** (พฤติกรรม)
- **Object** = ตัวจริงที่ถูกสร้าง (**Instantiation**) จาก Class ด้วย `new` และเติมค่าจริงลงไป

```js
class Instructor {
  constructor(_firstName, _lastName, _subjects) {
    this.firstName = _firstName;
    this.lastName = _lastName;
    this.subjects = _subjects;
  }
  sayHello() {
    return "Hey! I'm " + this.firstName + ". Nice to meet you!!!";
  }
  teach() {
    return "I teach " + this.subjects + ".";
  }
}

// ต้องประกาศ class ก่อนสร้าง object เสมอ
let kjidapa = new Instructor("Jidapa", "Kraisangka", ["HTML", "OOP:JS"]);
console.log(kjidapa.firstName); // อ่าน property
kjidapa.firstName = "Aj. Pa";   // แก้ property
console.log(kjidapa.sayHello()); // เรียก method
```

### 🔹 Inheritance และ Polymorphism (`extends` & `super`)

- **Inheritance (การสืบทอด):** Subclass สืบทอด properties และ methods ทั้งหมดจาก Superclass ด้วย `extends`
- **Polymorphism:** Subclass สามารถมี properties และ methods เฉพาะของตัวเองเพิ่มเติมจาก Superclass ได้

```js
class UnivInstructor extends Instructor {
  constructor(_firstName, _lastName, _subjects, _university, _campus) {
    super(_firstName, _lastName, _subjects); // เรียก constructor ของคลาสแม่ก่อน
    this.university = _university;
    this.campus = _campus;
  }
  getUniversity() {
    return "My office is at " + this.university + ", " + this.campus + ".";
  }
}
```

> ⚠️ **ข้อควรรู้ใน JS:** เราสามารถเพิ่ม property หรือ method ใหม่ให้ object ตัวใดตัวหนึ่งแบบ on-the-fly ได้เลย เช่น `kjidapa2.nickName = "Pa";` แต่ถ้าเรียก property ที่ยังไม่กำหนดจะได้ `undefined` และถ้าเรียก method ที่ยังไม่มีจะได้ error

---

## 4. Document Object Model (DOM)

### 🔹 DOM คืออะไร?

> 📌 **DOM (Document Object Model):** มาตรฐานของ W3C เป็น Programming Interface สำหรับเอกสารเว็บ (แบ่งเป็น Core DOM, XML DOM, HTML DOM) ที่มองหน้า HTML เป็น **ต้นไม้ของอ็อบเจกต์ (Tree of Objects)** เพื่อให้ภาษาอย่าง JS เข้าไปอ่าน แก้ไข เพิ่ม หรือลบเนื้อหา โครงสร้าง และ CSS ได้แบบไดนามิก

**ชนิดของ Node ใน HTML DOM:**
- **Document node** — เอกสารทั้งหน้า (รากสูงสุดคือ `document` → `<html>`)
- **Element node** — แท็ก HTML ทุกตัว (เช่น `<body>`, `<h1>`, `<p>`)
- **Text node** — ข้อความที่อยู่ข้างในแท็ก
- **Attribute node** — แอตทริบิวต์ของแท็ก (เช่น `align="left"`)
- **Comment node** — คอมเมนต์ใน HTML

ความสัมพันธ์ในต้นไม้: **Parent** (แม่), **Child** (ลูก), **Siblings** (พี่น้องในระดับเดียวกัน เช่น `<h1>` กับ `<p>`), **Ancestor** (บรรพบุรุษ), **Descendant** (ลูกหลาน)

---

### 🔹 การเข้าถึง Element และแก้ไข DOM

| Method | คืนค่าอะไร | ตัวอย่าง |
|---|---|---|
| `document.getElementById("id")` | Element ตัวเดียวที่มี `id` ตรงกัน | `document.getElementById("div_content")` |
| `document.getElementsByClassName("cls")` | คอลเลกชัน (คล้าย Array) ของทุกตัวที่มี class นั้น | `document.getElementsByClassName("colors")` |
| `document.getElementsByTagName("tag")` | คอลเลกชันของทุกแท็กชื่อนั้น | `document.getElementsByTagName("span")` |
| `document.querySelector("selector")` | Element **ตัวแรก**ที่ตรง CSS selector | `document.querySelector("#div_content")` |
| `document.querySelectorAll("selector")` | Static NodeList ของ**ทุกตัว**ที่ตรง CSS selector | `document.querySelectorAll(".cell")` |

**Properties/Methods ของ Element ที่ใช้บ่อย:**
- `element.innerHTML` — อ่าน/ตั้งค่า HTML ภายในแท็ก (ตีความแท็ก HTML ด้วย)
- `node.textContent` — อ่าน/ตั้งค่าเฉพาะข้อความล้วน ๆ (ไม่ตีความแท็ก HTML)
- `node.childNodes` / `node.firstChild` / `node.nodeValue` / `node.getRootNode()`

**การสร้าง ลบ และแก้ Attribute ของ Node:**
```js
// 1. สร้างและเพิ่ม Node
let divDemo = document.getElementById("div_demo");
let p2 = document.createElement("p");
let txtP2 = document.createTextNode("Second");
p2.appendChild(txtP2);   // ใส่ข้อความเข้า <p>
divDemo.appendChild(p2); // ใส่ <p> ต่อท้ายใน <div>

// 2. ลบ Node (ต้องอ้างผ่าน parent)
let divColor = document.getElementById("div_color");
let colorG = document.getElementById("color_G");
divColor.removeChild(colorG);

// 3. ตั้งค่า Attribute
colorG.setAttribute("class", "colors");
```

---

## 5. HTML Events และ `addEventListener`

**คืออะไร?** Event คือเหตุการณ์ที่เกิดขึ้นในหน้าเว็บ ไม่ว่าจะเกิดจากเบราว์เซอร์ (เช่น โหลดหน้าเสร็จ) หรือจากผู้ใช้ (เช่น คลิก พิมพ์ เลื่อนเมาส์)

### 🔹 Events ที่พบบ่อย

| หมวด | Event | เกิดเมื่อไร |
|---|---|---|
| เมาส์ | `onclick`, `ondblclick` | คลิก / ดับเบิลคลิก |
| เมาส์ (hover/กด) | `onmouseover`, `onmouseout`, `onmousedown`, `onmouseup`, `onmousemove` | เมาส์ชี้เข้า / ออกจาก element / กดปุ่มเมาส์ลง / ปล่อย / ขยับ |
| คีย์บอร์ด | `onkeydown`, `onkeypress`, `onkeyup` | กดปุ่มลง / กดค้างแล้วปล่อย / ปล่อยปุ่ม |
| ฟอร์ม | `onchange`, `onfocus`, `onsubmit`, `onreset`, `onselect` | ค่าเปลี่ยนและหลุดโฟกัส / ได้โฟกัส / ส่งฟอร์ม / รีเซ็ต / ลากคลุมข้อความ |
| หน้าต่าง/โหลด | `onload`, `onunload`, `onresize`, `onabort` | โหลดเสร็จ / ปิดหน้า / ปรับขนาดหน้าต่าง / ยกเลิกโหลดรูป |

### 🔹 2 วิธีผูก Event กับ JS

**วิธีที่ 1: ใส่ใน HTML Attribute โดยตรง**
```html
<button onclick="sum()">Sum Me</button>
```

**วิธีที่ 2: ผูกผ่าน JS ด้วย `addEventListener()` (แนะนำ)**
```js
let btn = document.getElementById("myBtn");
btn.addEventListener("click", myClickHandler); // สังเกต: ชื่อ event ไม่มีคำว่า "on" นำหน้า!
```

> ⭐ **จำแม่น ๆ:** ใน HTML ใช้ `onclick="..."` (มี `on`) แต่ใน `addEventListener("click", fn)` **ไม่มี `on`** และส่งชื่อฟังก์ชันเข้าไปแบบ**ไม่ต้องใส่วงเล็บ `()`** (ส่งเป็น callback)!
