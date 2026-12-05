# Final Guide · สรุปก่อนสอบ ITDS261 (วิศวกรรมซอฟต์แวร์)

## 📌 กติกาห้องสอบ
- **A4 ได้ 1 แผ่น** (เขียนชื่อ-รหัส + ส่งคืนก่อนออก)
- **Part 1 (15 คะแนน):** UI Design (การออกแบบส่วนติดต่อผู้ใช้) · Architecture & Design (สถาปัตยกรรมและการออกแบบ) · Code Review (การตรวจทานโค้ด) · VCS (ระบบควบคุมเวอร์ชัน) · Testing (การทดสอบ) · **Agentic SE (วิศวกรรมซอฟต์แวร์แบบเอเจนต์ — L14)**
- **Part 2 (25 คะแนน):** Detailed DFD (แผนภาพการไหลข้อมูลเชิงรายละเอียด) · ECP & BVA (การแบ่งกลุ่มสมมูลและค่าขอบเขต) · Path Analysis (การวิเคราะห์เส้นทาง) *(เตรียมเครื่องเขียนให้พร้อม)*

## ⭐ เช็กลิสต์ Part 1 (ส่วนที่เพิ่มใน Final Guide)
- **Theo Mandel's 3 Golden Rules (กฎทอง 3 ข้อ — UI):** (1) Place user in control (ให้ผู้ใช้ควบคุม) · (2) Reduce memory load (ลดภาระความจำ) · (3) Make interface consistent (หน้าตาสม่ำเสมอ)
- **UI Prototype (ต้นแบบ UI):** Low-fi (ความละเอียดต่ำ — หยาบ เน้นโครงสร้าง เช่น paper) vs High-fi (ความละเอียดสูง — สมจริง มี interaction)
- **Aesthetic Principles (สุนทรียศาสตร์เชิงวิศวกรรม):** Beauty (โครงสร้างเรียบง่าย ไม่ใช่แค่ UI), Symmetry (สมมาตรสม่ำเสมอ), Balance (สมดุล เลี่ยง God class คลาสที่ทำทุกอย่างคนเดียว), Proportion (ขนาดพอดี)
- **Fagan Inspection (การตรวจทานแบบเฟแกน 6 ขั้น):** Planning (วางแผน) → Overview (ภาพรวม) → Preparation (เตรียมตัว) → Inspection (หา defect ข้อบกพร่องอย่างเดียว) → Rework (แก้ไข) → Follow-up (ตรวจซ้ำ)
- **QA vs QC:** QA (ประกันคุณภาพ) = process (กระบวนการ) + product (ผลิตภัณฑ์) · QC (ควบคุมคุณภาพ) = ตรวจ product หา fault (ข้อบกพร่อง)
- **Validation vs Verification:** Validation (ตรวจยืนยัน) = *right software? (ตรงใจลูกค้าไหม)* · Verification (ทวนสอบ) = *software right? (ตรงสเปกไหม)*
- **Fault → Error → Failure:** Static defect (ข้อบกพร่องนิ่ง) → Internal state ผิด (สถานะภายในผิด) → External behavior ผิด (พฤติกรรมภายนอกล้มเหลว)
- **Agentic SE:** Spec (กำหนดสเปก) → Generate (สร้างโค้ด) → Verify (ตรวจสอบ) → Refine (ปรับปรุง) · Practice vs Failure Modes (เช่น Spec-first สเปกก่อน vs Prompt-and-pray สั่งสุ่ม)

## ⭐ สูตรและหลัก Part 2 (25 คะแนน)
- **DFD (แผนภาพการไหลข้อมูล):** ห้าม `Data Store ↔ Data Store` / `External ↔ External` / `External ↔ Data Store` โดยตรง, ระวัง Black hole (หลุมดำ — เข้าอย่างเดียว) / Miracle (ปาฏิหาริย์ — ออกอย่างเดียว) / Gray hole (หลุมเทา — เข้าไม่พอสร้างออก) / Balancing (สมดุล L0↔L1), ชื่อ Data Flow เป็นคำนามเท่านั้น
- **ECP (การแบ่งกลุ่มสมมูล):** แบ่ง Valid (ถูกต้อง) + Invalid (ไม่ถูกต้อง) classes แล้วเลือกตัวแทน (ทดสอบ Invalid ทีละ 1 ตัวแปร)
- **BVA (การวิเคราะห์ค่าขอบเขต):** `min-1, min, min+1, nom (ค่ากลางช่วง), max-1, max, max+1`
- **Path Analysis (การวิเคราะห์เส้นทาง):** จำนวน Independent Path (เส้นทางอิสระ) = **#Decision node (โหนดตัดสินใจ) + 1**, ทุก path ใหม่ต้องมี **อย่างน้อย 1 edge (เส้นเชื่อม) ใหม่**
