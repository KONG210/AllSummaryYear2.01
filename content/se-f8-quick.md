# Final · Part 2.2 สรุปก่อนสอบ: ECP & BVA

## 📌 ขั้นตอนทำข้อสอบ ECP & BVA
1. **ECP (Equivalence Class Partitioning):**
   - แบ่งช่วง **Valid** กับ **Invalid** (`< min`, `> max`, หรือผิดชนิดข้อมูล)
   - เลือก **ตัวแทน 1 ค่า** ต่อ 1 class แล้วเขียน Expected Output
2. **BVA (7-Point Boundary Value Analysis):**
   - ใช้สูตร 7 จุด: **`min-1`, `min`, `min+1`, `nom`, `max-1`, `max`, `max+1`**
   - **`min-1`** และ **`max+1`** → **Invalid** (Error)
   - **`min`, `min+1`, `nom`, `max-1`, `max`** → **Valid**
3. **ตาราง BVA แบบ Lab 12 (5 คอลัมน์):**
   - `Class` (รวม Low/High) → `All Cases` (`ขอบ-1, ขอบ, ขอบ+1`) → `Belonging Cases` (เฉพาะที่อยู่ใน class) → `Reduced Class` (เหลือแค่ขอบล่าง + ขอบบน) → `Expected Result`
   - ลองกรอกจริง: [เปิดหน้ากรอก Lab 12 (#utest:lab12)](#utest:lab12)
