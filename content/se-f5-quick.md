# Final · Part 1.5 สรุปก่อนสอบ: Testing & Usability (การทดสอบและความใช้งานง่าย)

## 📌 องค์ประกอบสำคัญที่ออกสอบ
- **QA vs QC:** **QA (Quality Assurance — การประกันคุณภาพ)** = วัด/ปรับปรุง *Process (กระบวนการ) & Product (ผลิตภัณฑ์)* · **QC (Quality Control — การควบคุมคุณภาพ)** = ตรวจ *Product (ผลิตภัณฑ์)* เพื่อหา *Faults (ข้อบกพร่อง)*
- **Verification vs Validation:**
  - **Verification (การทวนสอบ)** = *"Are we building the software right?"* (ตรง spec ขั้นก่อนหน้า)
  - **Validation (การตรวจยืนยัน)** = *"Are we building the right software?"* (ตรง intended usage การใช้งานจริง)
- **Fault → Error → Failure:** Static defect (ข้อบกพร่องนิ่งในโค้ด) → Incorrect internal state (สถานะภายในผิด) → Incorrect external behavior (พฤติกรรมภายนอกล้มเหลว) · *(Software does not degrade — ซอฟต์แวร์ไม่เสื่อมสภาพ; Fault ที่ไม่ถูก execute จะไม่เกิด Failure)*
- **Test Phases (ระยะทดสอบ):** Unit (หน่วย: เล็ก/เร็ว/ถูก/บ่อย) → Integration (รวมโมดูล) → System (ทั้งระบบ: แพง/นานๆ ครั้ง)
- **Black-box (กล่องดำ) vs White-box (กล่องขาว):** Black-box = Functional/Interface (ECP, BVA) · White-box = Control structure/Paths (Path Analysis)
- **When to Regression Test (เมื่อไรต้องทดสอบซ้ำหลังแก้ไข 4 กรณี):** After Bug Fixes (หลังแก้บั๊ก) · After New Features/Enhancement (หลังเพิ่มฟีเจอร์) · After Performance Improvements (หลังปรับประสิทธิภาพ) · During Routine Maintenance (ระหว่างบำรุงรักษา)
- **RTM (Requirements Traceability Matrix — ตารางติดตามความต้องการ):** เชื่อม **BRD (ธุรกิจ) ↔ FSD (ฟังก์ชัน) ↔ Test Case (`TC#`)**
- **Usability (ความใช้งานง่าย) 5 องค์ประกอบ:** Learnability (เรียนรู้ง่าย) · Efficiency (ทำงานเร็ว) · Memorability (จำง่าย) · Errors (ผิดพลาดน้อย) · Satisfaction (พึงพอใจ)
- **Usability Methods (วิธีทดสอบ 3 แบบ):** Task-Based Testing (ทำตามภารกิจ) · A/B Testing (เทียบ 2 แบบ) · Surveys & Questionnaires (แบบสำรวจ/แบบสอบถาม)
