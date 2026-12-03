# L2 · สรุปก่อนสอบ

> 🧠 [เริ่มทบทวนทฤษฎี ITDS241](#web-review) · [แบบฝึกบทนี้](#web-02-quiz)

## 🧠 ต้องเข้าใจ
- **HTML5 Media**: เล่นเสียง/วิดีโอได้โดยไม่ต้องใช้ปลั๊กอิน (`<audio>`, `<video>`) ส่วน YouTube ใช้ `<iframe>` กับ `/embed/VIDEO_ID`
- **Form Flow**: กด Submit → Browser เช็ก **Validation** ก่อน → ถ้าผ่านจึงส่งข้อมูลไปที่ **`action`** ด้วยวิธี **`method`** (`GET` หรือ `POST`)
- **`GET` vs `POST`**: `GET` ส่งข้อมูลผ่าน **URL** (`?name=value`) · `POST` แพ็กข้อมูลใน **HTTP packet body**
- **Semantic Elements** บอกความหมายของโครงสร้างเว็บให้ Browser, Screen Reader และ Search Engine เข้าใจ แทนการใช้ `<div>` ทั้งหมด

## 📌 Syntax ที่ต้องเขียนได้

```html
<!-- Audio, Video, YouTube -->
<audio controls autoplay>
    <source src="song.mp3" type="audio/mp3">
</audio>
<video width="320" height="240" controls>
    <source src="clip.mp4" type="video/mp4">
</video>
<iframe width="320" height="240" src="https://www.youtube.com/embed/62bIsvRcPv0"></iframe>
```

```html
<!-- Form + Validation + Elements -->
<form action="save.html" method="POST">
    <fieldset>
        <legend>Profile</legend>
        <label for="tel">Mobile:</label>
        <input type="tel" id="tel" name="mobile" pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}" title="XXX-XXX-XXXX" required>
        <input type="email" name="email" placeholder="Your e-mail" required>
        <input type="date" name="bd" max="2022-01-01">

        <input type="radio" name="gr" value="A" checked>A
        <input type="radio" name="gr" value="B">B
        <input type="checkbox" name="food" value="SW">Sandwich

        <textarea rows="3" cols="20" name="addr"></textarea>
        <select name="major">
            <option value="IT" selected>IT</option>
        </select>

        <button type="submit">Submit</button>
        <button type="reset">Clear</button>
    </fieldset>
</form>
```

## ⭐ ต้องจำ
| หัวข้อ | รายละเอียดสำคัญ |
|---|---|
| **Audio Formats** | MP3, WAV, OGG |
| **Video Formats** | MP4, WebM, OGG |
| **Button 3 Types** | `submit` (ส่งฟอร์ม) · `reset` (ล้างค่า) · `button` (ปุ่มทั่วไป) |
| **Validation Attributes** | `required`, `pattern`, `title`, `placeholder`, `min`, `max` |
| **Regex ตัวอย่าง** | `[A-Za-z]{3}` (ตัวอักษร 3 ตัว) · `[A-Z]{5,}` (พิมพ์ใหญ่ 5+ ตัว) · `.{2,4}` (ใด ๆ 2–4 ตัว) |
| **6 Semantic Tags** | `<header>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>` |

## ⚠️ มักสับสน
- **`radio` vs `checkbox`**: ทั้งคู่ต้องตั้ง **`name` เหมือนกัน** เพื่อจัดกลุ่ม แต่ `radio` เลือกได้ 1 ข้อ ส่วน `checkbox` เลือกได้หลายข้อ (และใช้ `checked` ตั้งค่าเริ่มต้น ส่วน `<option>` ใช้ `selected`)
- **`<label for="x">`** จับคู่กับ **`id="x"`** ไม่ใช่ `name="x"` — แต่เวลาส่งข้อมูลฟอร์มไป server จะส่งคู่ **`name=value`**
- **`<article>` vs `<section>`**: `<article>` คือเนื้อหาที่สมบูรณ์จบในตัวเอง (เช่น ข่าว/โพสต์) ส่วน `<section>` คือการแบ่งหมวดหมู่ในหน้าเว็บ (ซ้อนกันได้ทั้งสองทาง)
- แค่เขียน Semantic tags อย่างเดียว **ยังไม่เกิด Layout หลายคอลัมน์** ต้องใช้ CSS จัดการต่อ
