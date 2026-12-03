# L3 · สรุปก่อนสอบ

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [แบบฝึกบทนี้](#web-03-quiz)

## 🧠 ต้องเข้าใจ
- **CSS** แยกส่วนการตกแต่งออกจาก HTML ประกอบด้วย `selector { property: value; }`
- **Specificity** (ความเจาะจง): **ID (`#id`) > Class (`.class`) > Element (`tag`)** — ถ้าเท่ากัน ตัวที่เขียน **ทีหลังสุด** ชนะ
- **Cascading Order**: **Inline CSS > Internal CSS ≈ External CSS > Browser Default**
  - **Internal กับ External ระดับเท่ากัน!** ตัวที่อยู่ **หลัง** ใน `<head>` จะชนะ (หาก specificity เท่ากัน)
- **Box Model** จากในออกนอก: **Content → Padding → Border → Margin**
- **Relative Units** (`%`, `em`, `rem`) ปรับขนาดตาม container/font-size · **Absolute Units** (`px`, `pt`, `cm`) ขนาดคงที่

## 📌 Syntax ที่ต้องเขียนได้

```html
<!-- 3 วิธีใส่ CSS -->
<link rel="stylesheet" href="myStyle.css" />          <!-- External (ใน <head>) -->
<style> body { background-color: darkblue; } </style> <!-- Internal (ใน <head>) -->
<p style="color: white; font-size: 10em;">Hi</p>      <!-- Inline -->
```

```css
/* Selectors & Pseudo-class */
* { font-family: sans-serif; }       /* Universal */
p.clsSp { color: coral; }            /* <p> ที่มี class="clsSp" */
#p1, .clsSp { text-align: center; }  /* Grouping */
article p { color: #FF5511; }        /* Descendant: <p> ใน <article> */
a:hover { color: #00FF00; }          /* เมาส์ชี้ */
a:active { color: #FF0000; }         /* กำลังคลิก */

/* Box Model, Center Alignment & Nav */
section {
    width: 80%;
    margin: auto;                    /* จัดกล่องกึ่งกลางแนวนอน */
    padding: 10px;
    border: 2px dashed gray;         /* shorthand: width style color */
    border-radius: 12px;
}
nav a {
    display: block;                  /* เต็มความกว้าง ขึ้นบรรทัดใหม่ */
    text-decoration: none;           /* เอาขีดเส้นใต้ลิงก์ออก */
}
```

## ⭐ ต้องจำ
| สิ่งที่ใช้ | หน้าที่ |
|---|---|
| `padding` vs `margin` | `padding` = ช่องว่าง **ใน** ขอบ · `margin` = ช่องว่าง **นอก** ขอบ |
| `margin: auto;` | จัด block element กึ่งกลางแนวนอน (ต้องกำหนด `width` ด้วย) |
| `text-align: center;` | จัดข้อความภายในกึ่งกลาง |
| `float: left / right` | ให้ element ลอยชิดซ้าย/ขวา ข้อความไหลล้อม |
| `clear: left / right / both` | ห้าม element ลอยมาอยู่ข้าง ๆ ในฝั่งที่ระบุ |
| `display: block;` | ทำให้ element (เช่น `<a>`) ขึ้นบรรทัดใหม่และกว้างเต็มพื้นที่ |
| `text-decoration: none;` | ลบขีดเส้นใต้ของลิงก์ `<a>` |

## ⚠️ มักสับสน
- **Internal CSS ไม่ได้ชนะ External CSS เสมอไป!** ทั้งคู่ศักดิ์ศรีเท่ากัน ใครอยู่หลังใน `<head>` คนนั้นชนะ (ถ้า specificity เท่ากัน)
- **`#id` ชนะ `.class` และ `.class` ชนะ `tag`** ต่อให้ `tag` จะเขียนอยู่บรรทัดล่างกว่าก็ตาม
- `p.clsSp` (ไม่มีเว้นวรรค) = `<p>` ที่มี `class="clsSp"` · `article p` (มีเว้นวรรค) = `<p>` ที่อยู่ข้างใน `<article>`
- `border: 5px solid gray;` ต้องมีอย่างน้อย `border-style` เส้นถึงจะปรากฏ
