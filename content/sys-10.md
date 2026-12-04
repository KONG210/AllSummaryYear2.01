# Lab 10 · Shell Scripts

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-10-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [ลากจับคู่คำสั่ง](#match:sys-cmds) · [สรุปย่อก่อนสอบ](#sys-10-quick)

> 📌 ITDS212 Computer System Lab #10 · รศ.ดร.สุดสงวน งามสุริยโรจน์ & ดร.วรรณรัช สันติอมรทัต · October 15, 2026
> ⚠️ ไฟล์ Lab #10 เป็นใบสั่งงาน (`test1.sh` ถึง `test27.sh` อยู่ในสไลด์เลคเชอร์ที่ไม่ได้แนบมา) ส่วนความรู้ด้านล่างเป็นไวยากรณ์ bash พื้นฐานสำหรับเขียนและอ่าน shell scripts

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** Shell script เริ่มด้วย shebang `#!/bin/bash` และให้สิทธิ์รันด้วย `chmod +x file.sh` · ตัวแปรกำหนดแบบ **ห้ามเว้นวรรครอบ `=`** (`x=5`) แล้วอ่านด้วย `$x` · ตัวแปรพิเศษที่ออกสอบบ่อยคือ `$0` (ชื่อสคริปต์), `$1..` (arg), **`$#` (จำนวน arg)**, `$@` (ทุก arg), **`$?` (exit status)** · เปรียบเทียบตัวเลขใน `[ ... ]` ใช้ `-eq -ne -gt -ge -lt -le` (ห้ามใช้ `>` เพราะกลายเป็น redirect!)

## 1. งานที่ต้องทำ (ตามสไลด์ Lab #10)
- **Objective:** Learn how to write shell scripts
- สำหรับทุก shell script ในสไลด์เลคเชอร์ (**`test1.sh` ถึง `test27.sh`**):
  1. สร้างแต่ละไฟล์ script
  2. รันแต่ละ script
  3. ถ่ายภาพหน้าจอโค้ดและผลลัพธ์ (running outputs)
  4. **อธิบายว่าแต่ละ script ทำอะไร**
- รวมส่งเป็น 1 ไฟล์ PDF ชื่อ `6887xxx_lab10.pdf` ทาง MyCourses

---

## 2. การสร้างและรัน Shell Script

```bash
nano test1.sh          # หรือ vim test1.sh
chmod +x test1.sh      # ให้สิทธิ์ execute
./test1.sh             # รันโดยตรง (หรือ bash test1.sh)
```
```bash
#!/bin/bash            # shebang: บอก OS ว่าให้ใช้ /bin/bash รันไฟล์นี้
echo "Hello World"
```

---

## 3. ตัวแปร, Input และตัวแปรพิเศษ

```bash
name="ICT"             # ห้ามมีช่องว่างรอบ = เด็ดขาด!
echo "Hello $name"
read -p "Enter age: " age
echo "Age is $age"
today=$(date)          # command substitution: เก็บผลลัพธ์จากคำสั่ง
```

| ตัวแปรพิเศษ | ความหมาย |
|---|---|
| `$0` | ชื่อของ script |
| `$1, $2, ...` | argument ตัวที่ 1, 2, ... |
| **`$#`** | **จำนวน argument** ทั้งหมดที่ส่งเข้ามา |
| `$@` | argument ทั้งหมด (แยกทีละคำเมื่อใส่ `"$@"`) |
| **`$?`** | **exit status** ของคำสั่งล่าสุด (`0` = สำเร็จ) |
| `$$` | **PID** ของ shell/script ปัจจุบัน |

---

## 4. การคำนวณ, เงื่อนไข (`if` / `case`), Loop และ Function

### 🔹 คำนวณเลขจำนวนเต็ม
```bash
a=5; b=3
sum=$((a + b))         # Arithmetic expansion (นิยมสุด)
echo "Sum = $sum"
expr $a \* $b          # แบบเก่าต้อง escape * ด้วย \*
```

### 🔹 เงื่อนไข (`if` / `elif` / `else` และ `case`)
```bash
if [ $age -ge 18 ]; then
    echo "Adult"
elif [ $age -ge 12 ]; then
    echo "Teen"
else
    echo "Child"
fi
```

| เปรียบเทียบตัวเลข | ความหมาย | เปรียบเทียบ string / ไฟล์ | ความหมาย |
|---|---|---|---|
| `-eq` / `-ne` | เท่ากับ (`=`) / ไม่เท่ากับ (`≠`) | `=` / `!=` | string เท่า / ไม่เท่า |
| `-gt` / `-ge` | มากกว่า (`>`) / มากกว่าเท่ากับ (`≥`) | `-z str` / `-n str` | ว่าง / ไม่ว่าง |
| `-lt` / `-le` | น้อยกว่า (`<`) / น้อยกว่าเท่ากับ (`≤`) | `-f file` / `-d dir` | มีไฟล์ / มี directory |

> ⚠️ ใน `[ $a -ge 18 ]` ต้องเว้นวรรคหลัง `[` และก่อน `]` เสมอ และห้ามใช้ `>` เปรียบเทียบตัวเลขใน `[ ... ]` เพราะ shell จะตีความเป็นการ redirect output ลงไฟล์!

```bash
case $choice in
  1) echo "One" ;;
  2) echo "Two" ;;
  *) echo "Other" ;;
esac
```

### 🔹 Loop และ Function
```bash
for i in 1 2 3 4 5; do echo $i; done
for f in *.txt; do echo "File: $f"; done
for ((i=1; i<=5; i++)); do echo $i; done

count=1
while [ $count -le 5 ]; do
    echo $count
    count=$((count + 1))
done

greet() {
    echo "Hello $1"
}
greet "Student"
```
