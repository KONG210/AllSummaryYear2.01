# Final · Part 1.6 สรุปก่อนสอบ: Agentic SE (วิศวกรรมซอฟต์แวร์แบบเอเจนต์)

## 📌 องค์ประกอบสำคัญที่ออกสอบ
- **Traditional (แบบดั้งเดิม) vs Agentic (แบบเอเจนต์):**
  - Traditional: Dev ตัดสินใจ → AI แนะนำโค้ด (Suggests code) → Dev กด Accept/Reject (ยอมรับ/ปฏิเสธ)
  - Agentic: Dev ระบุ Task (กำหนดสเปก) → Agent วางแผน+เขียนโค้ด → Agent รันเทสต์+วนแก้ (Iterates) → Dev Review & Verify (ตรวจทานและยืนยัน)
- **AI Coding Agent 4 Components (องค์ประกอบ 4 ส่วน):**
  1. **Tools (เครื่องมือ):** Primitive actions (คำสั่งพื้นฐานระดับเดี่ยว มี I/O ชัดเจน)
  2. **Skills (ทักษะ):** Reusable capabilities (ความสามารถใช้ซ้ำที่ประกอบจากหลาย tool calls)
  3. **Connectors (ตัวเชื่อมต่อ):** Integrations (การเชื่อมต่อระบบภายนอกนอกเหนือ file system เช่น DBs, APIs)
  4. **Memory (หน่วยความจำ):** Persists across steps, sessions, and agents (คงอยู่ข้ามขั้น ข้ามเซสชัน และข้ามเอเจนต์)
- **Agentic SDLC (วงจรพัฒนาแบบเอเจนต์ — Iterative วนซ้ำ 4 ขั้น):** **Spec (กำหนดสเปก) → Generate (สร้างโค้ด) → Verify (ตรวจสอบ) → Refine (ปรับปรุง)**
- **5 Practices vs Failure Modes (แนวปฏิบัติที่ดี vs ความล้มเหลว):** Spec-first (สเปกก่อน) vs Prompt-and-pray (สั่งสุ่ม) · Verification-driven (ตรวจจริง) vs Confidence by plausibility (เชื่อเพราะดูน่าเชื่อ) · Context File Discipline (คุมไฟล์บริบท) vs Context starvation (ขาดบริบท) · Incremental Delegation (สั่งทีละขั้น) vs Overlong sessions (เซสชันยาวเกิน) · Commit Granularity (แบ่ง commit ย่อย) vs Ownership Transfer (โยนภาระให้ AI)
