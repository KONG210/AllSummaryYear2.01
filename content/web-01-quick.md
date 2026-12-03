# L1 · สรุปก่อนสอบ

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [แบบฝึกบทนี้](#web-01-quiz)

## 🧠 ต้องเข้าใจ
- **Internet ≠ WWW**: Internet คือโครงข่ายคอมพิวเตอร์โลกที่ใช้ **TCP/IP** ส่วน **WWW** (Tim Berners-Lee, 1992) คือบริการเว็บที่วิ่งบน Internet ผ่าน **HTTP** และเชื่อมโยงด้วย **Hyperlinks**
- **TCP** แบ่งข้อมูลเป็น **packet** แล้วประกอบกลับ · **IP** ส่ง packet (**routing**) ไปยังปลายทาง
- **IPv4** = `###.###.###.###` (แต่ละช่อง 0–255) · **DNS** แปลง Domain Name ↔ IP Address
- **IP Address = ที่อยู่ตึก · Port = หมายเลขห้อง** (ระบุ service บนเครื่อง)
- **Browser** แปลคำสั่ง HTML/CSS เป็นหน้าเว็บ, **ข้าม unknown tags** โดยไม่ error, และ **ยุบเว้นวรรคหลายตัวเหลือ 1 ช่องว่าง**

## 📌 Syntax ที่ต้องเขียนได้

```html
<!-- โครงสร้างมาตรฐาน HTML5 -->
<!DOCTYPE html>
<html lang="en">
    <head>
        <title>Page Title</title>
    </head>
    <body>
        <!-- คอมเมนต์: มี ! แค่ตอนเปิด -->
        <h1>Heading 1</h1>
        <p>ย่อหน้า <br> ขึ้นบรรทัดใหม่</p>
        <a href="page2.html">Relative Link</a>
        <a href="mailto:abc@example.com">Email</a>
        <img src="img/pic.png" alt="คำอธิบายรูป">
    </body>
</html>
```

```html
<!-- Lists & Table with colspan / rowspan -->
<ol><li>First</li></ol>
<ul><li>Bullet</li></ul>
<dl><dt>HTML</dt><dd>HyperText Markup Language</dd></dl>

<table>
    <tr>
        <th colspan="2">Header 2 cols</th>
    </tr>
    <tr>
        <td rowspan="2">Span 2 rows</td>
        <td>Cell A</td>
    </tr>
    <tr>
        <td>&nbsp;</td>
    </tr>
</table>
```

## ⭐ ต้องจำ
| หัวข้อ | รายละเอียดสำคัญ |
|---|---|
| **Port มาตรฐาน** | HTTP = `80` · FTP = `21` · Telnet = `23` · SMTP = `25` |
| **องค์ประกอบ URL** | `protocol://user:pass@domain:port/path` |
| **Tags ไม่มี Tag ปิด** | `<br>`, `<img>` (รวมถึง `<!DOCTYPE html>`) |
| **Table Tags** | `<table>`, `<tr>` (แถว), `<th>` (หัวตาราง: **หนา + กลาง**), `<td>` (ข้อมูล: ปกติ + ซ้าย) |
| **Character Entities** | `&lt;` (`<`), `&gt;` (`>`), `&amp;` (`&`), `&quot;` (`"`), `&apos;` (`'`), `&nbsp;` (เว้นวรรค), `&copy;` (`©`) |
| **ไฟล์รูปบนเว็บ** | GIF, JPEG, PNG, SVG |

## ⚠️ มักสับสน
- **HTML Tags เป็น case-insensitive** (นิยมพิมพ์เล็ก) แต่ **Character Entities เป็น case-sensitive**
- **ห้ามซ้อน Tag แบบไขว้ (overlap)**: `<p><b>ok</b></p>` ถูก · `<p><b>no</p></b>` ผิด
- คอมเมนต์ `<!-- ... -->` มี `!` **เฉพาะตอนเปิด** ไม่มีตอนปิด
- **Relative path** (`"about.html"`) เทียบจากโฟลเดอร์ไฟล์ปัจจุบัน · **Absolute path** (`"https://..."`) ใส่ URL เต็ม
- `<table>` โดย default **ไม่มีเส้นขอบ** และเซลล์ว่างควรใส่ `&nbsp;`
