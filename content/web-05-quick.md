# L5 · สรุปก่อนสอบ

## 🧠 ต้องเข้าใจ
- **JavaScript** เป็น scripting & interpreted language, **Weakly Typed** (ตัวแปรเปลี่ยนชนิดข้อมูลระหว่างรันได้)
- **`var` vs `let` vs `const`:** `var` เป็น function/global scope (ทะลุ `{}` ได้) · `let` และ `const` เป็น **block scope** (`const` แก้ค่าไม่ได้)
- **Strict (`===`) vs Abstract (`==`):** `===` เช็กทั้งค่าและชนิด (`"1" === 1` → `false`) · `==` แปลงชนิดก่อน (`"1" == 1` → `true`)
- **Object เป็น Reference:** `a = b` แล้วแก้ `b.age` ค่า `a.age` เปลี่ยนตามด้วย
- **`while` vs `do-while`:** `while` เช็กก่อนทำ (อาจไม่ทำเลย) · `do-while` ทำก่อนเช็ก (ทำ**อย่างน้อย 1 รอบ**เสมอ)

## 📌 Syntax ที่ต้องเขียนได้

```js
// Ternary operator (รูปย่อ if-else)
var bigger = num1 > num2 ? num1 : num2;

// switch-case (อย่าลืม break;)
switch (expr) {
  case "Soda":
  case "Sparking Water":
    console.log("30 Baht");
    break;
  default:
    console.log("Out of stock");
}

// Label + continue / break
myOuterLoop:
for (let a = 0; a < 10; a++) {
  for (let b = 0; b < 10; b++) {
    if (a % 6 !== 0) continue myOuterLoop;
  }
}

// วน Object properties ด้วย for...in
for (var prop in obj) {
  console.log(prop + "=" + obj[prop]);
}
```

## ⭐ ต้องจำ
| หัวข้อ | รายละเอียด |
|---|---|
| 6 Data Types | `Boolean`, `Number`, `String`, `Null`, `Undefined`, `Objects` |
| Built-in Objects | `Number` (`parseInt`, `parseFloat`, `isNaN`), `Math` (ไม่มี `new`, ใช้ `Math.PI`, `Math.pow`), `Date` (ISO 8601), `Array` (`push`, `pop`, `indexOf`, `map`, `filter`), `String` (`charAt`, `split`, `substring`) |
| Logical Operators | `&&` (AND), `\|\|` (OR), `!` (NOT) — ลำดับความสำคัญ: `!` → `&&` → `\|\|` |
| Precedence หลัก | `()` → `x++` → `!`, `++x` → `**` → `*, /, %` → `+, -` → `<, >` → `==, ===` → `&&` → `\|\|` → `=` |
| Counter vs Sentinel loop | รู้จำนวนรอบแน่นอน (`for`) vs รอค่าหยุด/flag (`while`) |

## ⚠️ มักสับสน
- ใส่แท็ก `<script>` ซ้ำลงในไฟล์ `.js` → Syntax Error (แท็ก `<script src="..."></script>` อยู่แค่ใน HTML)
- ลืม `break;` ใน `switch` → โค้ดจะไหลลงไปรัน `case` ถัดไปเรื่อย ๆ (fall-through)
- ใช้ `.` เข้าถึง property ที่มีเว้นวรรคไม่ได้ (ต้องใช้ `obj["parking permit"]`) และถ้าชื่อ key อยู่ในตัวแปร ต้องใช้ `obj[prop]` (ห้าม `obj.prop`)
- `Math` **ไม่มี constructor** (`new Math()` ผิด!) ต้องเรียก `Math.pow()`, `Math.PI` ตรง ๆ
