# L4 · CSS Part II: Layout, Flexbox, Responsive Web Design & Bootstrap

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#web-04-quiz) · [สรุปก่อนสอบ](#web-04-quick) · [ทบทวนทฤษฎี ITDS241](#web-review)

## ภาพรวมของบท

บทนี้ต่อยอดจาก CSS พื้นฐานไปสู่การ **จัดวางโครงสร้างหน้าเว็บ (Web Page Layout)** ให้ดูเป็นระเบียบ สวยงาม และปรับตัวได้ตามขนาดหน้าจอ (ตั้งแต่จอมือถือไปจนถึงจอคอมพิวเตอร์ขนาดใหญ่)

**เป้าหมายของบท (Course Objective)**
- ควบคุมหน้าตาของเว็บไซต์ด้วย CSS (Selector, Property, Value)
- รู้จักวิธีใส่ CSS ใน HTML ทั้ง 3 แบบ (External, Internal, Inline) และลำดับความสำคัญ (Cascading Order)
- จัด Layout หน้าเว็บด้วย Float และ Flexbox ได้
- ออกแบบเว็บแบบ Responsive (RWD) ด้วย Viewport และ Media Query (แนวคิด Mobile-first)
- ใช้ CSS Framework อย่าง **Bootstrap 5** สร้าง Grid Layout และ Component ได้อย่างรวดเร็ว

> 🔗 ภาพใหญ่: เราจะเริ่มจาก **วิธีใส่ CSS 3 แบบ** → **จัดโครงสร้างหน้าเว็บด้วย Semantic Tags + Float / Flexbox** → **ทำให้รองรับทุกหน้าจอด้วย Media Query (RWD)** → **ใช้ทางลัดด้วย Bootstrap Grid System**

---

## 1. ทบทวน CSS Syntax และวิธีใส่ CSS ใน HTML

### 🔹 CSS คืออะไร และเขียนอย่างไร?

**คืออะไร?** **Cascading Style Sheets (CSS)** ใช้สำหรับอธิบายว่า HTML element ต่าง ๆ จะถูกแสดงผลบนหน้าจอ กระดาษ หรือสื่ออื่น ๆ อย่างไร โดยแยกส่วน "การจัดรูปแบบ (style)" ออกจาก "โครงสร้างเนื้อหา (HTML tags)"

```css
/* นี่คือ Comment ใน CSS */
body {
  background-color: red;
  font-family: Arial;
}
```

องค์ประกอบของ CSS Rule 1 ชุด:
- **Selector** (เช่น `body`) → เลือกว่าจะแต่ง HTML ตัวไหน
- **Declaration block** (`{ ... }`) → กลุ่มคำสั่งตกแต่ง
- **Declaration** (`property: value;`) → คู่คุณสมบัติกับค่าที่กำหนด เช่น `background-color: red;`

---

### 🔹 3 วิธีในการใส่ CSS (How to Apply CSS)

| วิธี | ใส่ที่ไหน | จุดเด่น / เหมาะกับอะไร | ตัวอย่าง |
|---|---|---|---|
| **1. External CSS** | แยกไฟล์ `.css` แล้วลิงก์ใน `<head>` ด้วย `<link>` | ไฟล์เดียวคุมทั้งเว็บ แก้ที่เดียวเปลี่ยนทุกหน้า (แนะนำที่สุด) | `<link rel="stylesheet" href="myStyle.css" />` |
| **2. Internal CSS** | ใส่ใน `<style>` ภายใน `<head>` ของหน้านั้น | ใช้เมื่อหน้าเว็บหน้านั้นมีสไตล์เฉพาะตัว ไม่ซ้ำหน้าอื่น | `<style> body { background-color: darkblue; } </style>` |
| **3. Inline CSS** | ใส่ใน attribute `style` ของ tag นั้นโดยตรง | แต่งเฉพาะ element นั้น ๆ แก้ยากหากใช้เยอะ | `<p style="color: white; font-size: 10em;">...</p>` |

ตัวอย่าง **External CSS** ใน `<head>`:
```html
<head>
  <link rel="stylesheet" href="myStyle.css" />
</head>
```

ตัวอย่าง **Internal CSS**:
```html
<head>
  <style>
    body {
      background-color: darkblue;
      font-family: Arial;
    }
    h1 {
      color: white;
      font-style: italic;
    }
  </style>
</head>
```

---

### 🔹 ลำดับความสำคัญ (Cascading Order)

> 📌 **Cascading Order:** ถ้า HTML element เดียวกันถูกกำหนด style จากหลายที่พร้อมกัน ตัวที่อยู่ใกล้ element ที่สุดจะชนะเสมอ:
>
> **Inline CSS > Internal CSS > External CSS > Browser Default**

เช่น ถ้า External, Internal และ Inline ต่างกำหนด `background-color` ให้ `<body>` ค่าจาก **Inline CSS** จะทับค่าจาก Internal, External และค่าเริ่มต้นของ Browser ตามลำดับ

> ⭐ **จำง่าย ๆ:** ใครใกล้ตัว element ที่สุด คนนั้นชนะ! (Inline แปะติดตัวเลย → ชนะขาด)

---

## 2. CSS Web Page Layout และ Semantic HTML

### 🔹 โครงสร้างหน้าเว็บมาตรฐาน และแท็กจัดกลุ่ม

หน้าเว็บทั่วไปมักแบ่งเป็น 4 ส่วนหลัก: **Header** (ส่วนหัว) → **Navigation Bar** (แถบเมนู) → **Content / Main Content** (เนื้อหาหลัก อาจแบ่งเป็น 1, 2 หรือ 3 คอลัมน์ตามอุปกรณ์) → **Footer** (ส่วนท้าย)

HTML มีแท็กเชิงความหมาย (container-like tags) สำหรับแบ่งส่วนเหล่านี้:
- `<header>` — ส่วนหัวของหน้าเว็บ
- `<nav>` — แถบนำทาง (Navigation Bar)
- `<article>` — ส่วนเนื้อหาหลักที่เป็นอิสระในตัวเอง
- `<section>` — ส่วนย่อยภายในเนื้อหา
- `<footer>` — ส่วนท้ายของหน้าเว็บ
- `<div>` — กล่องอเนกประสงค์ ใช้รวมกลุ่ม element เพื่อแต่งด้วย CSS

### 🔹 5 เทคนิคการสร้าง Multicolumn Layout

1. **HTML Tables (`<table>`)** — *ไม่แนะนำสำหรับจัด Layout* (ควรใช้แสดงข้อมูลตารางเท่านั้น)
2. **CSS `float` property** — จัดวางกล่องลอยซ้าย-ขวา (แบบดั้งเดิม)
3. **CSS Flexbox** — จัดวางและกระจายพื้นที่แบบยืดหยุ่น (Responsive)
4. **CSS Framework** — ใช้ชุดเครื่องมือสำเร็จรูป เช่น Bootstrap
5. **CSS Grid** — ระบบตาราง 2 มิติ (มีทั้งแถวและคอลัมน์)

---

## 3. จัด Layout ด้วย CSS Float

**คืออะไร?** การสั่งให้ element "ลอย" ไปชิดซ้ายหรือขวา (`float: left` / `float: right`) แล้วให้เนื้อหาถัดไปไหลมาอยู่ข้าง ๆ แทนที่จะขึ้นบรรทัดใหม่

- `float: left | right` → ดันกล่องไปชิดซ้ายหรือขวา
- `clear: left | right | both` → ห้ามไม่ให้มี element ที่ float อยู่ด้านซ้าย/ขวา/ทั้งสองข้าง (บังคับลงบรรทัดใหม่)

```css
img {
  float: left;
}
p {
  clear: left; /* ห้ามมีตัว float อยู่ทางซ้ายของ <p> */
}
```

### 🔹 ตัวอย่างโครงสร้าง 3 คอลัมน์ด้วย Float

```html
<header><h1>Header</h1></header>
<nav>
  <a href="#">Link</a>
  <a href="#">Link</a>
  <a href="#">Link</a>
</nav>
<article class="container row">
  <article class="column"><h2>Column1</h2><p>...</p></article>
  <article class="column"><h2>Column2</h2><p>...</p></article>
  <article class="column"><h2>Column3</h2><p>...</p></article>
</article>
<footer><h1>Footer</h1></footer>
```

```css
* {
  font-family: sans-serif;
}
header, footer {
  overflow: hidden;
  background-color: #f1f1f1;
  padding: 3px;
  text-align: center;
}
nav {
  overflow: hidden;
  background-color: darkblue;
}
nav a {
  float: right;
  display: block;
  color: #f2f2f2;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
}
/* แบ่ง 3 คอลัมน์เท่ากัน */
.column {
  float: left;
  width: 33.33%;
  background-color: lightskyblue;
}
/* Clearfix: เคลียร์ float หลังจบ .row เพื่อไม่ให้ footer ลอยขึ้นไปซ้อน */
.row::after {
  content: "";
  display: table;
  clear: both;
}
```

> ⚠️ **ระวัง:** เวลาใช้ `float` กับคอลัมน์ใน container ถ้าไม่ทำ Clearfix (`.row::after { content: ""; display: table; clear: both; }`) หรือ `overflow: hidden` กล่องแม่จะยุบตัวและ `<footer>` อาจกระโดดขึ้นไปซ้อนทับคอลัมน์ได้

---

## 4. จัด Layout ด้วย CSS Flexbox

**คืออะไร?** **Flexbox (Flexible Box)** เป็นโมดูลจัดวางใน CSS ที่ช่วยให้จัดเรียง จัดแนว และกระจายพื้นที่ระหว่าง element ภายในกล่องได้ง่ายและยืดหยุ่น โดย**ไม่ต้องพึ่ง `float` หรือ `clear` อีกต่อไป**

องค์ประกอบมี 2 ระดับ:
1. **Flex Container (ตัวแม่)** — ใส่ `display: flex;` เพื่อให้ลูก ๆ กลายเป็น flex items
2. **Flex Items (ตัวลูก)** — element ลูกโดยตรง (direct children) ของ container

```html
<section class="container">
  <div>1</div>
  <div>2</div>
  <div>3</div>
</section>
```

```css
.container {
  display: flex;
  flex-direction: row;           /* แนวนอน (ค่าเริ่มต้น) หรือ column (แนวตั้ง) */
  flex-wrap: wrap;               /* ล้นบรรทัดแล้วปัดลงบรรทัดใหม่ */
  justify-content: space-evenly; /* จัดระยะห่างตามแกนหลัก */
  align-items: center;           /* จัดตำแหน่งตามแกนขวาง */
}
```

### 🔹 Properties สำคัญของ Flex Container

| Property | ค่าที่ใช้บ่อย | หน้าที่ |
|---|---|---|
| `display` | `flex` | เปิดโหมด Flexbox ให้กับลูกโดยตรง |
| `flex-direction` | `row`, `row-reverse`, `column`, `column-reverse` | กำหนดทิศทางแกนหลัก (แนวนอน / แนวตั้ง) |
| `flex-wrap` | `nowrap`, `wrap`, `wrap-reverse` | กำหนดว่าจะให้ขึ้นบรรทัดใหม่เมื่อพื้นที่ไม่พอหรือไม่ |
| `justify-content` | `flex-start`, `flex-end`, `center`, `space-between`, `space-around`, `space-evenly` | จัดการพื้นที่และตำแหน่งตาม**แกนหลัก** (Main Axis) |
| `align-items` | `flex-start`, `flex-end`, `center` | จัดตำแหน่งตาม**แกนขวาง** (Cross Axis) |

### 🔹 ตัวอย่าง Navbar + 3 คอลัมน์ด้วย Flexbox

```css
nav {
  background-color: darkblue;
  display: flex;
  flex-direction: row;
  justify-content: flex-end; /* ดันลิงก์ไปชิดขวา */
}
nav a {
  display: block;
  color: #f2f2f2;
  padding: 14px 16px;
  text-decoration: none;
}
.container {
  background-color: gainsboro;
  display: flex;
  flex-direction: row;
  justify-content: space-evenly;
}
.column {
  background-color: lightskyblue;
}
```

> ⭐ **ข้อดีของ Flexbox:** จัดกึ่งกลางทั้งแนวตั้งและแนวนอนง่ายมาก (แค่ `display: flex; justify-content: center; align-items: center;`) และไม่ต้องเขียน clearfix เหมือน `float`

---

## 5. Responsive Web Design (RWD) และ Media Query

### 🔹 RWD และ Mobile-first คืออะไร?

> 📌 **Responsive Web Design (RWD):** แนวทางการออกแบบเว็บที่ใช้เพียง HTML และ CSS (Media Query) เพื่อปรับหน้าตาและเนื้อหาให้แสดงผลได้ดีบนทุกอุปกรณ์และทุกขนาดหน้าจอ

- **Mobile-first:** ออกแบบ CSS ฐานสำหรับ**หน้าจอมือถือก่อน** (เช่น เรียงเป็นแนวตั้ง 1 คอลัมน์ `flex-direction: column;`) แล้วค่อยใช้ Media Query เพิ่มเงื่อนไขสำหรับจอที่ใหญ่ขึ้น (แท็บเล็ต / เดสก์ท็อป)

### 🔹 `<meta>` Viewport (ห้ามลืม!)

ก่อนทำ Responsive ต้องใส่แท็ก `<meta name="viewport">` ใน `<head>` เสมอ เพื่อบอกให้เบราว์เซอร์ปรับความกว้างของหน้าเว็บตามความกว้างหน้าจออุปกรณ์จริงและตั้งค่าระดับซูมเริ่มต้นเป็น `1.0`

```html
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>
```

### 🔹 CSS Media Query

**คืออะไร?** กฎ `@media` ใช้ตรวจสอบเงื่อนไขของอุปกรณ์ (เช่น ความกว้าง/ความสูงของ viewport, แนวนอน/แนวตั้ง, ความละเอียด) แล้วเลือกใช้ CSS เฉพาะเมื่อเงื่อนไขเป็นจริง

```css
@media mediatype and (expressions) {
  /* CSS Block */
}
```

ตัวอย่างการใช้งานจริง (แบบ Mobile-first):
```css
/* ค่าเริ่มต้นสำหรับมือถือ: เมนูและคอลัมน์เรียงแนวตั้ง */
nav {
  background-color: darkblue;
  display: flex;
  flex-direction: column;
}
.container {
  display: flex;
  flex-direction: column;
}
.column {
  background-color: #FFC300;
}

/* เมื่อหน้าจอกว้างตั้งแต่ 600px ขึ้นไป (แท็บเล็ต/เดสก์ท็อป) */
@media screen and (min-width: 600px) {
  header {
    background-color: #F5B7B1;
  }
  nav {
    flex-direction: row-reverse;
    justify-content: flex-start;
  }
  .container {
    flex-direction: row; /* เปลี่ยนเป็นเรียงแนวนอน */
  }
  .column {
    background-color: #EBDEF0;
  }
}
```

> ⚠️ **มักสับสน (`min-width` vs `max-width`):**
> - `min-width: 600px` = ใช้เมื่อหน้าจอ **≥ 600px** (ใหญ่กว่าหรือเท่ากับ — นิยมใช้กับ **Mobile-first**)
> - `max-width: 768px` = ใช้เมื่อหน้าจอ **≤ 768px** (เล็กกว่าหรือเท่ากับ)

---

## 6. CSS Framework: Bootstrap 5

### 🔹 CSS Framework และ Bootstrap คืออะไร?

**CSS Framework** คือชุดโครงสร้าง CSS/JS สำเร็จรูปที่ช่วยให้พัฒนาหน้าเว็บได้เร็วขึ้น สวยงามสม่ำเสมอ และมี UI Component ให้ใช้ทันที (เช่น Bootstrap, Tailwind CSS, Bulma, UIkit)

**Bootstrap (v5)** เป็น Front-end Framework ฟรีที่เน้น **Responsive และ Mobile-first** เป็นแกนหลัก

### 🔹 4 ขั้นตอนสร้างหน้าเว็บด้วย Bootstrap

1. **เตรียม HTML5 Template + Viewport:** ต้องมี `<!DOCTYPE html>` และ `<meta name="viewport" content="width=device-width, initial-scale=1">`
2. **นำเข้า Bootstrap CSS และ JS Bundle ผ่าน CDN ใน `<head>`:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <title>Getting started with BS</title>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.2.0/dist/js/bootstrap.bundle.min.js"></script>
</head>
<body>
</body>
</html>
```

3. **จัดวางโครงสร้างด้วย Container และ 12-Column Grid System:**

Bootstrap แบ่ง Container ออกเป็น 3 แบบ:
- `.container` — กำหนด `max-width` คงที่ตามแต่ละ Breakpoint (มีขอบซ้าย-ขวา)
- `.container-fluid` — กว้างเต็ม `width: 100%` ทุกขนาดหน้าจอ
- `.container-{breakpoint}` — กว้าง `100%` จนกว่าจะถึง breakpoint ที่กำหนด

**กฎเหล็กของ Bootstrap Grid:**
> 📌 **ลำดับชั้น:** `container` → `row` → `col` → `content`
> ระบบ Grid สร้างบน Flexbox และแบ่ง **1 แถว (`.row`) ออกเป็นสูงสุด 12 คอลัมน์** (ผลรวมตัวเลขคอลัมน์ในแถวควรไม่เกิน 12)

```html
<main class="container-fluid">
  <!-- แถวที่ 1: แบ่ง 6 + 6 = 12 ส่วน (ซ้อนกันแนวตั้งเมื่อจอ < 576px) -->
  <section class="row">
    <div class="col-sm-6">Row 1, Col 1 (Span 6 units)</div>
    <div class="col-sm-6">Row 1, Col 2 (Span 6 units)</div>
  </section>

  <!-- แถวที่ 2: แบ่ง 8 + 4 = 12 ส่วน -->
  <section class="row">
    <div class="col-sm-8">Row 2, Col 1 (Span 8 units)</div>
    <div class="col-sm-4">Row 2, Col 2 (Span 4 units)</div>
  </section>
</main>
```

4. **ใส่ Class ตกแต่งและ Component สำเร็จรูป:**
- **Content / Typography / Utilities:** เช่น `class="display-3 text-center"` (ซ้อนหลายคลาสในแท็กเดียวได้), Image, Table, Spacing, Color
- **Components:** Accordion, Card, Carousel, Dropdown, List Group, Navbar, Form, Modal, Toast ฯลฯ

> ⭐ **สรุปจุดจำ Bootstrap:** จอเล็กกว่า `sm` (576px) คอลัมน์ `col-sm-*` จะเรียงซ้อนกันเป็นแนวตั้งอัตโนมัติ (Mobile-first!) พอจอกว้างตั้งแต่ 576px ขึ้นไปจึงเรียงต่อกันตามสัดส่วนที่กำหนด
