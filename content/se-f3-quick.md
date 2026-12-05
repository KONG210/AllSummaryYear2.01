# Final · Part 1.3 สรุปก่อนสอบ: Implementation & Code Review (การพัฒนาโค้ดและการตรวจทาน)

## 📌 องค์ประกอบสำคัญที่ออกสอบ
- **Implementation (การลงมือเขียนโค้ด 4 ขั้น):** Writing code (เขียนโค้ด) → Unit testing (ทดสอบระดับหน่วย) → Debugging (แก้จุดบกพร่อง) → Configuration management (จัดการโครงแบบ)
- **Good Implementations (โค้ดที่ดี 6 ด้าน):** Readability (อ่านง่าย) · Maintainability (ดูแลรักษาง่าย) · Performance (ประสิทธิภาพดี) · Traceability (ติดตามย้อนกลับได้) · Correctness (ถูกต้อง) · Completeness (ครบถ้วน)
- **Style Guide (คู่มือมาตรฐานโค้ด 3 กฎ):** Avoid dangers (เลี่ยงอันตราย) · Enforce best practices (บังคับใช้แนวปฏิบัติที่ดี) · Ensure consistency (สร้างความสม่ำเสมอ)
- **Debugging (แก้จุดบกพร่อง 4 เฟส):** Stabilization / Reproduction (ทำซ้ำให้เกิดปัญหาเดิม) → Localization (ระบุตำแหน่งที่ผิด) → Correction (แก้โค้ด) → Verification (ตรวจยืนยันหลังแก้)
- **Code Smells (กลิ่นไม่ดีในโค้ด) → Refactoring (การปรับโครงสร้างโค้ด):**
  - Duplicated code (โค้ดซ้ำ) / Long method (เมธอดยาว) → **Extract method (แยกเมธอด)** / **Substitute algorithm (เปลี่ยนอัลกอริทึม)**
  - Large class (คลาสใหญ่เกิน) → **Extract class (แยกคลาส)**
  - Switch statement (เงื่อนไข switch ยาว) → **Replace conditional with polymorphism (ใช้ Polymorphism แทนเงื่อนไข)**
  - Feature envy (ใช้ข้อมูลคลาสอื่นมากเกิน) / Inappropriate Intimacy (ล้วงข้อมูลกันลึกเกิน) → **Move method (ย้ายเมธอด)**
- **Fagan Inspection (การตรวจทานแบบเฟแกน 6 ขั้น — Roles: Moderator ผู้ดำเนินการ, Author ผู้เขียน, Reader ผู้อ่าน, Inspector ผู้ตรวจ):**
  1. **Planning (วางแผน):** Entry criteria (เกณฑ์เริ่มต้น) + นัดคน/เวลา
  2. **Overview (ภาพรวม):** อธิบาย + แบ่ง Roles (บทบาท)
  3. **Preparation (เตรียมตัว):** อ่านเตรียมตัวตาม Role
  4. **Inspection (ตรวจหาข้อบกพร่อง):** **หา Defect (ข้อบกพร่อง) เท่านั้น ห้ามเถียงหาวิธีแก้!**
  5. **Rework (แก้ไข):** Author (ผู้เขียน) แก้
  6. **Follow-up (ติดตามผล):** ตรวจซ้ำว่าไม่เกิด Secondary defects (ข้อบกพร่องใหม่จากการแก้)
- **Modern Code Review Tools (เครื่องมือตรวจโค้ดสมัยใหม่):** GitHub · Gerrit Code Review · Phabricator
