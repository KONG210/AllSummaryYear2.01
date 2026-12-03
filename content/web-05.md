# L5 · Introduction to JavaScript

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#web-05-quiz) · [สรุปก่อนสอบ](#web-05-quick) · [ทบทวนทฤษฎี ITDS241](#web-review)

## ภาพรวมของบท

บทนี้เป็นการก้าวเข้าสู่ **JavaScript (JS)** — ภาษาที่ทำให้หน้าเว็บนิ่ง ๆ (HTML + CSS) มีชีวิตชีวา โต้ตอบกับผู้ใช้ได้จริง โดยเปิดบทด้วยโปรเจกต์ตัวอย่าง **เกม Tic Tac Toe** แล้วเจาะลึกพื้นฐานภาษา JS ตั้งแต่ตัวแปร ชนิดข้อมูล Built-in Objects ตัวดำเนินการ ไปจนถึงโครงสร้างควบคุมการทำงาน (เงื่อนไขและลูป)

**เป้าหมายของบท (Class Objectives)**
- อธิบายแนวคิดพื้นฐานของ JavaScript และบทบาทในเว็บแอปพลิเคชันได้
- เขียน JavaScript พื้นฐาน (ตัวแปร, ชนิดข้อมูล, Built-in Objects, Operators) ได้
- อธิบายและประยุกต์ใช้โครงสร้างควบคุมการทำงาน (`if-else`, `switch`, `while`, `do-while`, `for`, `label`) ได้

> 🔗 ภาพใหญ่: **HTML** = โครงสร้างเนื้อหา, **CSS** = หน้าตาและความสวยงาม, **JavaScript** = พฤติกรรมและการโต้ตอบแบบไดนามิก

---

## 1. ภาพรวมโปรเจกต์ Tic Tac Toe และ JavaScript คืออะไร?

### 🔹 Web Application Components (4 องค์ประกอบ)

1. **HTML** (1 ไฟล์) — อธิบายเนื้อหาและโครงสร้างของหน้าเว็บ
2. **Media files** (0 หรือมากกว่า) — รูปภาพ เสียง วิดีโอ
3. **CSS files** (0 หรือมากกว่า) — การจัดรูปแบบและหน้าตา
4. **JavaScript files** (0 หรือมากกว่า) — พฤติกรรมแบบไดนามิกและการโต้ตอบ

### 🔹 JavaScript คืออะไร และทำอะไรได้บ้าง?

> 📌 **JavaScript:** เป็น **scripting language** (ภาษาโปรแกรมแบบน้ำหนักเบา) และเป็น **interpreted language** (รันได้ทันทีโดยไม่ต้อง compile ล่วงหน้า) ออกแบบมาเพื่อเพิ่ม **interactivity** ให้หน้า HTML พร้อมชุดไลบรารีมาตรฐานที่เรียกว่า **APIs**

**JS ทำอะไรได้บ้าง?**
- ใส่ข้อความแบบไดนามิกลงในหน้า HTML
- ตอบสนองต่อเหตุการณ์ (Events) เช่น การคลิกเมาส์ การพิมพ์
- อ่านและแก้ไข HTML elements (ผ่าน DOM)
- ตรวจสอบความถูกต้องของข้อมูล (Validate data) ก่อนส่ง
- ตรวจจับเบราว์เซอร์ของผู้ใช้ และสร้าง Cookies

### 🔹 ตัวอย่างแนวคิดจากเกม Tic Tac Toe

ในเกม Tic Tac Toe สไลด์แสดงการผสาน HTML + CSS + JS เข้าด้วยกัน:
- **HTML:** สร้างตาราง 3x3 ด้วย `<div data-cell-index="0" class="cell"></div>` ถึง `8`, ข้อความสถานะ `.game-status`, และปุ่ม `.game-restart`
- **CSS:** ใช้ `display: grid; grid-template-columns: repeat(3, auto);` จัดตาราง 3 คอลัมน์
- **JS:** ดักคลิกทุกช่องด้วย `addEventListener("click", handleCellClick)`, ตรวจสอบว่าช่องว่างหรือไม่และเกมยังเล่นอยู่ไหม (`if (gameState[clickedCellIndex] !== "" || !gameActive) return;`), อัปเดต `gameState` และสลับผู้เล่น `"X"` / `"O"`, ตรวจเงื่อนไขชนะจาก `winningConditions` 8 รูปแบบ และเช็กเสมอด้วย `!gameState.includes("")`

---

## 2. วิธีใช้งาน JavaScript ใน HTML (How to use JS)

เราสามารถใส่ JS ได้ 2 วิธีหลัก:

| วิธี | ตำแหน่งที่ใส่ | หมายเหตุสำคัญ |
|---|---|---|
| **Internal JS** | ใส่โค้ดในแท็ก `<script> ... </script>` | วางใน `<head>`, `<body>` หรือทั้งคู่ก็ได้ |
| **External JS** | แยกไฟล์ `.js` แล้วนำเข้าด้วย `<script src="myScript.js"></script>` | **ในไฟล์ `.js` ห้ามใส่แท็ก `<script>`** เขียนโค้ด JS ล้วน ๆ ได้เลย |

```html
<!-- 1. Internal JS -->
<script>
  console.log("Hello World!!!");
</script>

<!-- 2. External JS -->
<script src="myScript.js"></script>
```

**การแสดงผล (Displaying Output):**
- แสดงบน **Console** (สำหรับนักพัฒนา debug): `console.log(value);` (เปิด Console: Windows กด `F12` / macOS กด `Option + Cmd + J`)
- แสดงบน **Webpage**: แก้ไขเนื้อหาผ่าน DOM (เรียนละเอียดใน L6)

---

## 3. ตัวแปรใน JavaScript (`var`, `let`, `const`)

**คืออะไร?** ตัวแปรคือพื้นที่เก็บข้อมูลชั่วคราวโดยอ้างอิงผ่านชื่อ เครื่องหมาย `=` ใน JS คือ **assignment operator** (กำหนดค่าจากขวาไปซ้าย) ไม่ใช่เครื่องหมายเท่ากับทางคณิตศาสตร์

**กฎการตั้งชื่อตัวแปร:**
- ต้องขึ้นต้นด้วยตัวอักษร
- ประกอบด้วยตัวอักษรและตัวเลขเท่านั้น ห้ามมีช่องว่าง
- ห้ามใช้คำสงวน (Keyword) ของ JS เช่น `var`, `let`, `if`

### 🔹 เปรียบเทียบ `var` vs `let` vs `const` (ES6)

| คำสั่ง | ขอบเขต (Scope) | เปลี่ยนค่าทีหลังได้ไหม | ประกาศชื่อซ้ำได้ไหม |
|---|---|---|---|
| `var` | Function / Global scope | ได้ | ได้ (มักเกิดปัญหาค่าถูกทับใน `{}`!) |
| `let` | **Block scope** (`{ ... }`) | ได้ | ไม่ได้ใน block เดียวกัน |
| `const` | **Block scope** (`{ ... }`) | **ไม่ได้** (ค่าคงที่) | ไม่ได้ |

```js
var number = 1;
{
  var number = 4; // ทับตัวนอกเพราะ var ไม่สน block {}
}
console.log("number is " + number); // 4

let num2 = 2;
{
  let num2 = 5; // อยู่แค่ใน block {} นี้
}
console.log("num2 is " + num2); // 2
```

> ⚠️ **มักสับสน:** ลูป `for (var i = 0; i < 10; i++)` จะทำให้ `i` หลุดออกมานอกลูปได้ แต่ถ้าใช้ `let` ตัวแปรจะอยู่เฉพาะในลูปเท่านั้น

---

## 4. ชนิดข้อมูล (Data Types) และ Built-in Objects

JavaScript เป็นภาษาแบบ **Weakly Typed** (ตัวแปรเดียวสามารถเปลี่ยนไปเก็บค่าคนละชนิดข้อมูลได้ระหว่างรันโปรแกรม เช่น จากตัวเลขเป็นข้อความ) และเช็กชนิดข้อมูลได้ด้วย `typeof`

### 🔹 6 ชนิดข้อมูลหลักใน JavaScript

1. **Boolean** — ค่าตรรกะ มี 2 ค่าคือ `true` และ `false`
2. **Number** — ตัวเลข มีค่าตั้งแต่ `-(2^53 - 1)` ถึง `2^53 - 1`
3. **String** — ข้อความ (เชื่อมข้อความด้วย `+`)
4. **Null** — ค่าว่างที่ตั้งใจกำหนดให้ไม่มี object ("Nothing")
5. **Undefined** — ตัวแปรที่ประกาศไว้แล้วแต่ยังไม่ได้กำหนดค่า
6. **Objects** — แบ่งเป็น **User-defined objects** และ **Built-in Standard objects**

---

### 🔹 User-defined Object

**คืออะไร?** ข้อมูลแบบกลุ่มก้อนที่ประกอบด้วยหลาย property (คู่ `key: value`)

```js
var wudhichart = {
  firstName: "Wudhichart",
  lastName: "Sawangphol",
  age: 30,
  feesPaid: true
};

// เข้าถึงได้ 2 แบบ: จุด (.) หรือ วงเล็บเหลี่ยม (["..."])
wudhichart.age = 40;
wudhichart["feesPaid"] = false;
wudhichart["parking permit"] = "blue"; // ชื่อมีเว้นวรรคต้องใช้ [""]

var prop = "age";
console.log(wudhichart[prop]); // ใช้ตัวแปรเป็นชื่อ key ได้เมื่อใช้ []
```

> ⭐ **จำไว้:** Object ใช้การอ้างอิง (Reference) ถ้าเขียน `aCandidate = wudhichart;` แล้วแก้ `wudhichart.age = 40` ค่า `aCandidate.age` จะเปลี่ยนเป็น `40` ด้วยเพราะชี้ไปที่ก้อนเดียวกัน!

---

### 🔹 Built-in Standard Objects (5 ตัวสำคัญ)

| Object | ตัวอย่างการสร้าง | Properties / Methods ที่ต้องรู้จัก |
|---|---|---|
| **Number** | `new Number("10")` | `Number.parseInt("10.569")` (`10`), `Number.parseFloat("10.569")` (`10.569`), `Number.isNaN()`, `Number.isInteger()`, `.toString()`, `.valueOf()`, `.toExponential()` |
| **Math** | *(ไม่มี constructor เรียกตรง)* | `Math.PI`, `Math.SQRT2`, `Math.pow(x, y)`, `Math.round(x)`, `Math.abs(x)` |
| **Date** | `new Date()` (ปัจจุบัน)<br>`new Date("2017-08-13T10:20:30")` (ISO 8601) | `Date.parse()`, `.getDate()`, `.getDay()`, `.getFullYear()` (นับจาก 1 Jan 1970 UTC เป็น ms) |
| **Array** | `["Wudhichart", "Wud"]`<br>`new Array(5)` | `.length`, `Array.isArray()`, `.push()` (เพิ่มท้าย), `.pop()` (ลบและคืนตัวท้าย), `.indexOf()`, `.forEach()`, `.map()`, `.filter()`, `.reduce()`, `.every()`, `.some()` |
| **String** | `"Hello World"`<br>`new String("Hello World")` | `.length`, `.charAt(1)` (`"e"`), `.split(" ")`, `.substring(3, 10)` |

---

## 5. ตัวดำเนินการ (JavaScript Operators)

### 🔹 Arithmetic & Assignment Operators

- **Arithmetic:** `+`, `-`, `*`, `/`, `%` (หารเอาเศษ เช่น `5 % 3` ได้ `2`), `**` (ยกกำลัง), `++` (เพิ่ม 1), `--` (ลด 1)
- **Assignment:** `=`, `+=`, `-=`, `*=`, `/=`, `%=`, `**=` (เช่น `x += y` คือ `x = x + y`)

### 🔹 Comparison Operators (`==` vs `===`)

> 📌 **Strict vs Type-converting Comparison:**
> - **Strict (`===`, `!==`):** ต้องมี**ทั้งค่าและชนิดข้อมูลเหมือนกัน**จึงจะเป็น `true` (เช่น `"1" === 1` ได้ `false`)
> - **Abstract / Type-converting (`==`, `!=`):** แปลงชนิดข้อมูลให้ตรงกันก่อนแล้วค่อยเทียบ (เช่น `"1" == 1` ได้ `true`)

เครื่องหมายเปรียบเทียบอื่น ๆ: `>`, `>=`, `<`, `<=`

### 🔹 Logical Operators (`&&`, `||`, `!`)

| Operator | ชื่อ | ตัวอย่าง | ความหมาย |
|---|---|---|---|
| `&&` | Logical AND | `expr1 && expr2` | จริงเมื่อ**ทั้งคู่**เป็นจริง |
| `||` | Logical OR | `expr1 || expr2` | จริงเมื่อ**อย่างน้อยหนึ่งฝั่ง**เป็นจริง |
| `!` | Logical NOT | `!expr` | กลับค่าความจริง (`true` ↔ `false`) |

```js
// ตัวอย่างการใช้ && และ ||
if (mark >= 80 && mark <= 100) {
  grade = "A";
}
if (a === "" || b === "" || c === "") {
  console.log("ยังมีช่องว่าง");
}
```

### 🔹 ลำดับความสำคัญของตัวดำเนินการ (Operator Precedence)

เรียงจากทำก่อน → ทำทีหลัง:
1. `()` วงเล็บ
2. Postfix `x++`, `x--`
3. `!`, Unary `+` / `-`, Prefix `++x`, `--x` *(ขวาไปซ้าย)*
4. `**` ยกกำลัง
5. `*`, `/`, `%` *(ซ้ายไปขวา)*
6. `+`, `-` *(ซ้ายไปขวา)*
7. `<`, `<=`, `>`, `>=`
8. `==`, `!=`, `===`, `!==`
9. `&&` (Logical AND)
10. `||` (Logical OR)
11. `=`, `+=`, `-=` Assignment

---

## 6. โครงสร้างควบคุมการทำงาน (Execution Control Structures)

โดยปกติ JS จะรันคำสั่งจากบนลงล่างทีละบรรทัด แต่เราควบคุมทิศทางได้ 2 แบบ คือ **Decision (ตัดสินใจ)** และ **Repetition (ทำซ้ำ)**

### 🔹 Decision Control Structures (เงื่อนไข)

1. **`if` / `if-else` / `if-else-if`** — เลือกทำตามเงื่อนไขที่เป็น Boolean
2. **Conditional (Ternary) Operator** — รูปย่อของ `if-else`: `condition ? expr1 : expr2`
```js
var biggerNumber = num1 > num2 ? num1 : num2;
```
3. **`switch` statement** — จับคู่ค่า `expression` กับ `case` ต่าง ๆ (อย่าลืม `break;` เพื่อไม่ให้ไหลไปทำ case ถัดไป และมี `default:` กรณีไม่ตรงเลย)
```js
var expr = "Soda";
switch (expr) {
  case "Coke":
    console.log("Coke is 30 Baht.");
    break;
  case "Soda":
  case "Sparking Water":
    console.log("Soda or Sparking Water is 30 Baht.");
    break;
  default:
    console.log("Sorry, we are out of " + expr + ".");
}
```

---

### 🔹 Repetition Control Structures (ลูป)

| ชนิดลูป | ทำงานอย่างไร | เหมาะกับงานแบบไหน |
|---|---|---|
| `while (cond) { ... }` | เช็กเงื่อนไข**ก่อน**ทำ ถ้าเป็นเท็จตั้งแต่แรกจะไม่รันเลย | **Sentinel-controlled loop** (ไม่รู้จำนวนรอบล่วงหน้า รอจนกว่า flag/ค่าหยุดจะเกิด) |
| `do { ... } while (cond);` | ทำ**ก่อนอย่างน้อย 1 รอบ** แล้วค่อยเช็กเงื่อนไข | งานที่ต้องรันอย่างน้อย 1 ครั้งเสมอ |
| `for (init; cond; final) { ... }` | กำหนดค่าเริ่มต้น; เงื่อนไข; อัปเดตตัวนับ ในบรรทัดเดียว | **Counter-controlled loop** (รู้จำนวนรอบชัดเจน) |

**`break`, `continue` และ `label`:**
- `break [label];` — หยุดและออกจากลูป (หรือ `switch` / `label` ที่ระบุ) ทันที
- `continue [label];` — ข้ามรอบปัจจุบันไปเริ่มรอบถัดไปของลูป (หรือ `label` ที่ระบุ)

```js
// ตัวอย่าง Label + Nested Loop
myOuterLoop:
for (let a = 0; a < 10; a++) {
  for (let b = 0; b < 10; b++) {
    if (a % 6 !== 0) {
      continue myOuterLoop; // กระโดดข้ามไปรอบถัดไปของลูปนอกทันที
    }
    console.log("a=" + a + " b=" + b);
  }
}
```

### 🔹 การวนลูปกับ Array และ User-defined Object

```js
// วน Array ด้วย for ปกติ
var instructors = ["Wudhichart", "Wuddy", "Wud"];
for (var i = 0; i < instructors.length; i++) {
  console.log("Instructor" + (i + 1) + ": " + instructors[i]);
}

// วนทุก property ของ Object ด้วย for...in
var wudhichart = { firstName: "Wudhichart", age: 30 };
for (var prop in wudhichart) {
  console.log(prop + "=" + wudhichart[prop]);
}
```

> ⚠️ **ระวัง Infinite Loop:** ต้องมั่นใจว่าโค้ดในลูปมีการเปลี่ยนแปลงค่าในเงื่อนไขเสมอ (เช่น `n++` หรือเปลี่ยน `flag = 1`) ไม่งั้นเบราว์เซอร์จะค้าง!
