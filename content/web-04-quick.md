# L4 · สรุปก่อนสอบ

## 🧠 ต้องเข้าใจ
- **Cascading Order:** Inline CSS (`style=""`) > Internal CSS (`<style>`) > External CSS (`<link>`) > Browser Default (ใกล้ตัวสุดชนะ)
- **Layout 5 แบบ:** Table (ไม่แนะนำ), Float (`float` + `clear`), **Flexbox** (`display: flex`), CSS Framework (Bootstrap), CSS Grid
- **Flexbox:** แยกเป็น **Flex Container** (ตัวแม่ ใส่ `display: flex`) และ **Flex Items** (ลูกโดยตรง) — ไม่ต้องใช้ `float`/`clear`
- **RWD & Mobile-first:** ออกแบบสำหรับ**มือถือก่อน** (เช่น เรียงคอลัมน์แนวตั้ง) แล้วใช้ `@media screen and (min-width: ...)` ขยายสำหรับจอใหญ่
- **Bootstrap 5 Grid:** สร้างบน Flexbox, 1 แถวมี **12 คอลัมน์**, โครงสร้างบังคับ `container` → `row` → `col` → `content`

## 📌 Syntax ที่ต้องเขียนได้

```html
<!-- External CSS & Viewport (ต้องอยู่ใน <head>) -->
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<link rel="stylesheet" href="myStyle.css" />
```

```css
/* Flexbox Container */
.container {
  display: flex;
  flex-direction: row;           /* row | column | row-reverse | column-reverse */
  flex-wrap: wrap;               /* nowrap | wrap */
  justify-content: space-evenly; /* flex-start | flex-end | center | space-between | space-around | space-evenly */
  align-items: center;           /* flex-start | flex-end | center */
}

/* Clearfix สำหรับ Float */
.row::after {
  content: "";
  display: table;
  clear: both;
}

/* Media Query (Mobile-first: จอกว้าง >= 600px) */
@media screen and (min-width: 600px) {
  .container { flex-direction: row; }
}
```

```html
<!-- Bootstrap Grid (ผลรวมต่อ row <= 12) -->
<main class="container-fluid">
  <section class="row">
    <div class="col-sm-8">8 units</div>
    <div class="col-sm-4">4 units</div>
  </section>
</main>
```

## ⭐ ต้องจำ
| หัวข้อ | สิ่งที่ต้องจำ |
|---|---|
| ลำดับความสำคัญ CSS | Inline > Internal > External > Browser Default |
| `justify-content` vs `align-items` | แกนหลัก (`flex-direction`) vs แกนขวาง |
| `.container` vs `.container-fluid` | มี `max-width` ตาม breakpoint vs กว้าง `100%` ตลอด |
| `col-sm-6` | แบ่งครึ่ง (6/12) เมื่อจอ >= 576px, ถ้าน้อยกว่าจะซ้อนแนวตั้ง |
| แท็ก Layout เชิงความหมาย | `<header>`, `<nav>`, `<article>`, `<section>`, `<footer>`, `<div>` |

## ⚠️ มักสับสน
- `min-width: 600px` แปลว่าจอ **600px ขึ้นไป** (ไม่ใช่เล็กกว่า 600px); `max-width: 768px` แปลว่าจอ **768px ลงมา**
- ใช้ `float` แล้วลืม `clear: both` (หรือ `.row::after` clearfix) → footer จะลอยขึ้นไปซ้อนกับคอลัมน์
- ลืม `<meta name="viewport" content="width=device-width, initial-scale=1.0">` → Media Query บนมือถือจะไม่ทำงานตามขนาดจอจริง
- ใช้ `<style>` ในไฟล์ `.css` หรือลืม `rel="stylesheet"` ใน `<link>` → CSS ไม่แสดงผล
