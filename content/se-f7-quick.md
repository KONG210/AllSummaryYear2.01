# Final · Part 2.1 สรุปก่อนสอบ: Detailed DFD (แผนภาพการไหลของข้อมูล)

## 📌 ขั้นตอนทำข้อสอบ DFD (Data Flow Diagram — แผนภาพการไหลของข้อมูล)
1. **Level 0 (Context Diagram — แผนภาพบริบท):** มี **Process (กระบวนการ) `0`** อันเดียว + **External Entities (เอนทิตีภายนอก)** + **Data Flows (เส้นทางการไหลข้อมูล)** (**ห้ามมี Data Store แหล่งจัดเก็บข้อมูล**)
2. **Level 1 (Detailed DFD — แผนภาพรายละเอียด):** แตกเป็น `1.0, 2.0, 3.0...` + ใส่ **Data Store (`D1, D2...`)** (แยกลูกศรอ่าน/เขียนชัดเจน)
3. **ตรวจ Balancing (การตรวจสมดุล):** External flows ใน Level 1 ต้องตรงกับ Level 0 **ทุกเส้น (ชื่อ + ทิศทาง)** · *(ถ้าแตก Level 2 จาก `3.0` ให้ Balance กับ `3.0`)*
4. **ตั้งชื่อ Data Flow เป็นคำนามเท่านั้น (ห้ามเป็นคำกริยา)** เช่น `Enrollment Record` (ไม่ใช่ `Save Record`)
5. **ตรวจ 3 Flow ต้องห้าม (Illegal Direct Flows):** ห้าม `External ↔ External`, ห้าม `Data Store ↔ Data Store`, ห้าม `External ↔ Data Store` (**ทุกอย่างต้องผ่าน Process**)
6. **ตรวจ 3 Holes (จุดผิดพลาดของ Process):**
   - **Black Hole (หลุมดำ):** มีแต่ Input (เข้า) ไม่มี Output (ออก)
   - **Miracle (ปาฏิหาริย์):** มีแต่ Output (ออก) ไม่มี Input (เข้า)
   - **Gray Hole (หลุมเทา):** Input (ข้อมูลเข้า) ไม่พอสร้าง Output (ข้อมูลออก)
