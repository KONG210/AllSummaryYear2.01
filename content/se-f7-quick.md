# Final · Part 2.1 สรุปก่อนสอบ: Detailed DFD

## 📌 ขั้นตอนทำข้อสอบ DFD
1. **Level 0 (Context):** มี Process `0` อันเดียว + External Entities + Data Flows (**ห้ามมี Data Store**)
2. **Level 1 (Detailed):** แตกเป็น `1.0, 2.0, 3.0...` + ใส่ Data Store (`D1, D2...`)
3. **ตรวจ Balancing:** External flows ใน Level 1 ต้องตรงกับ Level 0 **ทุกเส้น (ชื่อ + ทิศทาง)**
4. **ตรวจ 3 Flow ต้องห้าม:** ห้าม `External ↔ External`, ห้าม `Data Store ↔ Data Store`, ห้าม `External ↔ Data Store` (**ทุกอย่างต้องผ่าน Process**)
5. **ตรวจ 3 Holes:**
   - **Black Hole:** เข้าอย่างเดียว ไม่ออก
   - **Miracle:** ออกอย่างเดียว ไม่เข้า
   - **Gray Hole:** Input ไม่พอสร้าง Output
