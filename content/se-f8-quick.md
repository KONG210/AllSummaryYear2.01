# Final · Part 2.2 สรุปก่อนสอบ: ECP & BVA (การแบ่งกลุ่มสมมูลและค่าขอบเขต)

## 📌 ขั้นตอนทำข้อสอบ ECP & BVA (Black-box Testing — การทดสอบกล่องดำ)
1. **ECP (Equivalence Class Partitioning — การแบ่งกลุ่มสมมูล):**
   - แบ่งช่วง **Valid (ถูกต้อง)** กับ **Invalid (ไม่ถูกต้อง)** (`< min`, `> max`, หรือ Non-integer ผิดชนิดข้อมูล)
   - เลือก **ตัวแทน 1 ค่า** ต่อ 1 class แล้วเขียน Expected Output (ผลลัพธ์ที่คาดหวัง)
   - ⚠️ **กฎสำคัญ:** ทดสอบ **Invalid ทีละ 1 ตัวแปรเท่านั้น** (ห้ามใส่ Invalid พร้อมกันหลายช่อง)
2. **BVA (7-Point Boundary Value Analysis — การวิเคราะห์ค่าขอบเขต 7 จุด):**
   - ใช้สูตร 7 จุด: **`min-1`, `min`, `min+1`, `nom` (ค่าปกติกลางช่วง), `max-1`, `max`, `max+1`**
   - **`min-1`** และ **`max+1`** → **Invalid** (Error) · **`min`, `min+1`, `nom`, `max-1`, `max`** → **Valid**
   - หลายตัวแปร (Single Fault Assumption — สมมติฐานความผิดพลาดเดี่ยว): **Robust BVA = $6n + 1$** (2 ตัวแปร = 13 เคส, ไม่นับ `(nom, nom)` ซ้ำ) · **Standard BVA = $4n + 1$**
3. **ตาราง BVA แบบ Lab 12 (5 คอลัมน์):**
   - `Class (กลุ่มช่วงรวม Low/High)` → `All Cases (ขอบ-1, ขอบ, ขอบ+1)` → `Belonging Cases (เฉพาะที่อยู่ในกลุ่ม)` → `Reduced Class (ขอบล่าง + ขอบบน)` → `Expected Result (ผลที่คาดหวัง)`
   - ลองกรอกจริง: [เปิดหน้ากรอก Lab 12 (#utest:lab12)](#utest:lab12)
