# L3 · Cascading Style Sheets (CSS Part I)

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#web-03-quiz) · [สรุปก่อนสอบ](#web-03-quick) · [ทบทวนทฤษฎี ITDS241](#web-review)

## ภาพรวมของบท

ในบทที่ 1–2 เราใช้ HTML วางโครงสร้างและเนื้อหาของหน้าเว็บไปแล้ว แต่หน้าตาที่ได้ยังเป็นขาว-ดำเรียบ ๆ เรียงจากบนลงล่าง บทนี้จึงนำ **CSS (Cascading Style Sheets)** เข้ามาควบคุมหน้าตา สี ฟอนต์ กรอบ และการจัดวางตำแหน่งของ element บนหน้าเว็บ ตั้งแต่ไวยากรณ์พื้นฐาน Selectors, Specificity, วิธีแทรก CSS ทั้ง 3 แบบ, Cascading Order ไปจนถึง Box Model และ Alignment

**เป้าหมายของบท (Course Objective)**
- ควบคุมการแสดงผลและรูปลักษณ์ของเว็บไซต์ด้วย Style Sheets ได้
- เขียน CSS ด้วยองค์ประกอบ **Selector, Property, Value** ได้ถูกต้อง
- นำ CSS ไปใช้ในเอกสาร HTML ทั้ง 3 รูปแบบได้: **Inline, Internal และ External** รวมถึงเข้าใจลำดับความสำคัญ (Specificity & Cascading Order)

**ลำดับเนื้อหา:** CSS คืออะไร & Syntax → สีใน CSS → CSS Selectors & Specificity → วิธีแทรก CSS 3 แบบ & Cascading Order → Properties พื้นฐาน (Font, Border, Box Model, Dimension & Units, Float & Clear) → ตัวอย่างการประยุกต์จัด Alignment และ Navigation Bar

> 🔗 ภาพใหญ่: HTML ทำหน้าที่บอกว่า "นี่คือหัวข้อ นี่คือเมนู นี่คือย่อหน้า" ส่วน CSS แยกหน้าที่ออกมาบอกว่า "หัวข้อนี้สีน้ำเงิน เมนูนี้เรียงแนวนอน ย่อหน้านี้กว้าง 80% และอยู่กึ่งกลาง" — ยิ่งใช้ External CSS ไฟล์เดียวคุมทั้งเว็บ ก็ยิ่งแก้ดีไซน์ทั้งเว็บไซต์ได้จากไฟล์เดียว

---

## 1. CSS คืออะไร และ CSS Syntax

### 🔹 นิยามของ CSS

> 📌 **Definition:** **CSS (Cascading Style Sheets)** คือภาษาที่ใช้กำหนดวิธีการแสดงผล (layout, สี, ฟอนต์, ระยะห่าง) ของ HTML elements บนหน้าจอ กระดาษ หรือสื่ออื่น ๆ โดย **แยกส่วนการจัดรูปแบบออกจาก HTML tags**

### 🔹 โครงสร้างคำสั่ง CSS (CSS Syntax)

```css
/* นี่คือ Comment ใน CSS */
header {
    background-color: darkblue;
    text-align: center;
    padding: 30px;
    font-size: 35px;
    color: white;
}
```

- **Selector** (`header`): ตัวชี้เป้าว่าจะนำสไตล์นี้ไปใช้กับ HTML element ไหน
- **Declaration Block** (`{ ... }`): กลุ่มคำสั่งตกแต่งภายในปีกกา
- **Declaration** (`color: white;`): 1 คำสั่ง ประกอบด้วย **`property: value;`** คั่นด้วยโคลอน (`:`) และปิดท้ายด้วยเซมิโคลอน (`;`)

### 🔹 การกำหนดสี (HTML/CSS Color Code)

กำหนดได้ทั้ง **ชื่อสีมาตรฐาน** (เช่น `darkblue`, `coral`, `red`) และ **รหัสเลขฐานสิบหก RGB Hexadecimal** (`#RRGGBB`):
- `#FF0000` (red), `#00FF00` (green), `#0000FF` (blue), `#FFA500` (orange), `#FFD700` (gold)

---

## 2. CSS Selectors และ Specificity

### 🔹 Selectors พื้นฐานที่ต้องใช้คล่อง

สมมติเรามี HTML ชุดนี้:
```html
<article>
    <p id="p1">This is paragraph 1</p>
    <div class="clsSp">This is another div</div>
    <p class="clsSp">This is paragraph 2</p>
</article>
<p>This is paragraph 3</p>
```

| ชนิด Selector | รูปแบบ | ตัวอย่าง | เลือกอะไรบ้าง |
|---|---|---|---|
| **Universal** | `*` | `* { color: coral; }` | ทุก element บนหน้าเว็บ |
| **Element** | `tag` | `p { color: coral; }` | `<p>` ทุกตัวในหน้า |
| **Class** | `.className` | `.clsSp { color: coral; }` | ทุก element ที่มี `class="clsSp"` |
| **Element + Class** | `tag.className` | `p.clsSp { color: coral; }` | เฉพาะ `<p>` ที่มี `class="clsSp"` (ไม่โดน `<div>`) |
| **ID** | `#idName` | `#p1 { color: coral; }` | element เดียวที่มี `id="p1"` (ID ต้องไม่ซ้ำกันในหน้า) |
| **Grouping** | `sel1, sel2` | `#p1, .clsSp { ... }` | ใช้สไตล์เดียวกันกับหลาย selector (คั่นด้วยจุลภาค `,`) |
| **Descendant** | `parent child` | `article p { ... }` | `<p>` ทุกตัวที่อยู่ข้างใน `<article>` (คั่นด้วยเว้นวรรค) |
| **Pseudo-class** | `tag:state` | `a:hover`, `a:active` | เลือกตามสถานะพิเศษของ element |

**หมายเหตุเพิ่มเติม:**
- **Multiple classes:** 1 element มีหลาย class ได้โดยคั่นด้วยเว้นวรรค เช่น `<p class="line red">` จะได้สไตล์จากทั้ง `.line` และ `.red`
- **Pseudo-class ของลิงก์ (`<a>`):**
  - `a` → สถานะปกติ
  - `a:hover` → เมื่อเอาเมาส์ไปชี้ (mouse-over)
  - `a:active` → ขณะกำลังคลิกเลือก (being clicked)

### 🔹 CSS Specificity (เมื่อกฎชนกัน ใครชนะ?)

เมื่อมีกฎ CSS หลายข้อชี้ไปที่ element เดียวกัน และกำหนด property เดียวกัน (เช่น `background-color`) ลำดับความเฉพาะเจาะจง (**Specificity**) จะตัดสินว่ากฎไหนชนะ:

> 🔥 **ลำดับความสำคัญ (จากมากไปน้อย):** **ID (`#id`) > Class (`.class`) / Pseudo-class > Element (`tag`)**
> และถ้า **Specificity เท่ากัน** → กฎที่เขียน **ทีหลังสุด (latest rule)** จะชนะ

**ตัวอย่างวิเคราะห์ตามสไลด์:**
```html
<h1 id="blue" class="green">This is our tester</h1>
```
```css
#header { background-color: blue; }      /* id="header" ไม่ตรงกับ id="blue"! */
h1.green { background-color: green; }    /* element + class = ชนะ! */
h1 { background-color: yellow; }         /* element */
.red { background-color: red; }          /* class="red" ไม่ตรง */
```
ผลลัพธ์: พื้นหลังของ `<h1>` เป็นสี **`green`** เพราะ `#header` ไม่ตรงกับ `id="blue"` และ `h1.green` มี specificity สูงกว่า `h1`

---

## 3. วิธีเพิ่ม CSS ทั้ง 3 แบบ และ Cascading Order

### 🔹 3 วิธีในการใส่ CSS ให้เอกสาร HTML

| วิธี | ตำแหน่งที่เขียน | ข้อดี / การใช้งาน |
|---|---|---|
| **1. External CSS** | แยกเป็นไฟล์ `.css` ต่างหาก แล้วเชื่อมใน `<head>` ด้วย `<link rel="stylesheet" href="myStyle.css" />` | **แนะนำที่สุด** — ใช้ CSS ไฟล์เดียวคุมหน้าเว็บได้หลายสิบหน้า แก้ที่เดียวเปลี่ยนทั้งเว็บ |
| **2. Internal CSS** | เขียนในแท็ก `<style> ... </style>` ภายใน `<head>` ของไฟล์ HTML | ใช้เมื่อหน้า HTML นั้นมีสไตล์เฉพาะตัวต่างจากหน้าอื่น |
| **3. Inline CSS** | เขียนใน attribute `style="..."` ของแท็ก HTML โดยตรง | ใช้ปรับเฉพาะ element เดียวแบบเร่งด่วน (ไม่เหมาะกับงานใหญ่เพราะแก้ยาก) |

### 🔹 Cascading Order (ลำดับการทับซ้อน)

> 📌 **Rule:** **Inline CSS > Internal CSS ≈ External CSS > Browser Default**

> ⚠️ **จุดที่คนมักเข้าใจผิด (ออกสอบบ่อย!):**
> **Internal CSS และ External CSS มีลำดับความสำคัญเท่ากัน!** ไม่ใช่ว่า Internal จะชนะ External เสมอไป — ตัวที่ถูกโหลดหรือเขียน **ทีหลัง** ใน `<head>` จะเป็นตัวชนะ (เมื่อ Specificity เท่ากัน)

ดูตัวอย่างเปรียบเทียบ:
```html
<head>
    <style>
        h1 { background-color: deeppink; }
    </style>
    <link rel="stylesheet" href="myStyle.css" /> <!-- ในไฟล์นี้มี h1 { background-color: orange; } -->
</head>
```
ในเคสนี้ `<link>` (External) อยู่ **หลัง** `<style>` (Internal) และทั้งคู่ใช้ selector `h1` เท่ากัน → ผลลัพธ์คือสี **`orange`**!
แต่ถ้า Internal ใช้ `.colored` (Class) ส่วน External ใช้ `h1` (Element) → **`.colored` ชนะ** เพราะ **Specificity** ของ Class สูงกว่า Element (Specificity มาก่อนลำดับก่อน-หลัง)

---

## 4. Properties พื้นฐาน: Font, Border, Box Model, Units, Float

### 🔹 Font Properties

```css
.exampleFont {
    color: #4F4F4F;
    font-family: Arial, Helvetica, sans-serif; /* ใส่สำรองหลายชื่อ จบด้วย generic family */
    font-size: 2em;       /* หน่วย px หรือ em */
    font-weight: bold;    /* normal | bold | 600 */
    font-style: italic;
}
```
- **Specific font-family** (เช่น `Arial`, `Courier New`) vs **Generic font-family** (เช่น `sans-serif`, `serif`, `monospace` ที่เกือบทุก browser รองรับ)

### 🔹 Border และ Box Model

ทุก HTML element เปรียบเสมือนกล่องสี่เหลี่ยม (**Box Model**) ที่เรียงจากชั้นในสุดออกไปนอกสุด:
**Content** (เนื้อหา) → **Padding** (ช่องว่างระหว่างเนื้อหากับขอบ) → **Border** (เส้นขอบ) → **Margin** (ระยะห่างนอกเส้นขอบกับ element อื่น)

```css
.exampleBorder {
    border-color: #FF5511;
    border-width: 2px;
    border-style: dashed; /* solid | dotted | dashed | hidden */
    border-radius: 12px;  /* ทำมุมโค้ง */
}

.exampleBox {
    width: 600px;
    border: 5px solid gray; /* shorthand: width style color */
    margin: 40px;           /* นอกกรอบ */
    padding: 20px;          /* ในกรอบ */
}
```

### 🔹 Dimension (`width`, `height`) และ CSS Units

- **Absolute Length Units** (ขนาดคงที่): `px`, `pt`, `cm`, `mm`, `in`
- **Relative Length Units** (ขนาดสัมพัทธ์กับ element อื่น — ยืดหยุ่นตามหน้าจอ):
  - `%` — สัมพัทธ์กับขนาดของ container แม่ (เช่น `.outerBox` กว้าง `80%` ของจอ และ `.innerBox` กว้าง `50%` ของ `.outerBox`)
  - `em` — สัมพัทธ์กับ `font-size`
  - `rem` — สัมพัทธ์กับ root font-size

### 🔹 Float และ Clear

- `float: left | right | none;` — ดัน element (เช่น รูปภาพ) ให้ลอยชิดซ้ายหรือขวา แล้วให้ข้อความไหลล้อมรอบ
- `clear: left | right | both | none;` — ห้ามไม่ให้มี element ลอยอยู่ด้านข้างในฝั่งที่ระบุ (เช่น `p { clear: left; }` จะผลักย่อหน้าลงไปอยู่ใต้รูปที่ `float: left` แทนที่จะไหลข้าง ๆ)

---

## 5. CSS in Action: Alignment และ Navigation Bar

### 🔹 จัดกล่องให้อยู่กึ่งกลาง (Center Alignment)

ใช้ `width` ที่น้อยกว่า 100% คู่กับ `margin: auto;` เพื่อจัด block element ให้อยู่กึ่งกลางแนวนอน:

```css
section {
    width: 80%;
    margin: auto; /* จัดกึ่งกลางแนวนอน */
}
p {
    border: 1px grey dashed;
    padding: 10px;
}
```

### 🔹 สร้าง Navigation Bar จาก `<nav>` และ `<a>`

ปกติแท็ก `<a>` เป็น inline element (กว้างเท่าตัวอักษร) เมื่ออยากให้ลิงก์ใน `<nav>` กดง่ายเต็มแถบเหมือนปุ่มเมนู ให้เปลี่ยนเป็น `display: block;` และเอาขีดเส้นใต้ออกด้วย `text-decoration: none;`:

```css
nav {
    display: block;
    padding: 10px;
}
nav a {
    display: block;              /* กินพื้นที่เต็มความกว้าง ขึ้นบรรทัดใหม่ต่อลิงก์ */
    background-color: #AED6F1;
    padding: 5px;
    font-family: Arial, sans-serif;
    color: #1F618D;
    text-align: center;
    text-decoration: none;       /* ลบขีดเส้นใต้ของลิงก์ออก */
}
```

> ⭐ เคล็ดลับจำสอบ: `margin: auto;` ใช้จัด **block element** ให้อยู่กึ่งกลาง ส่วน `text-align: center;` ใช้จัด **ข้อความข้างใน** ให้อยู่กึ่งกลาง · `display: block;` ทำให้ element ขึ้นบรรทัดใหม่และกินพื้นที่เต็มความกว้างของ container
