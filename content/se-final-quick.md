# Final Guide · สรุปก่อนสอบ ITDS261

## 📌 กติกาห้องสอบ
- **A4 ได้ 1 แผ่น** (เขียนชื่อ-รหัส + ส่งคืนก่อนออก)
- **Part 1 (15 คะแนน):** UI Design · Architecture & Design · Code Review · VCS · Testing · **Agentic SE (L14)**
- **Part 2 (25 คะแนน):** Detailed DFD · ECP & BVA · Path Analysis (เตรียมเครื่องเขียนให้พร้อม)

## ⭐ เช็กลิสต์ Part 1 (ส่วนที่เพิ่มใน Final Guide)
- **Theo Mandel's 3 Golden Rules (UI):** (1) Place user in control · (2) Reduce memory load · (3) Make interface consistent
- **UI Prototype:** Low-fi (หยาบ เน้นโครงสร้าง เช่น paper) vs High-fi (สมจริง มี interaction)
- **Aesthetic Principles:** Beauty (เรียบง่าย ไม่ใช่แค่ UI), Symmetry, Balance (เลี่ยง God class), Proportion (ขนาดพอดี)
- **Fagan Inspection:** Planning → Overview → Preparation → Inspection (หา defect อย่างเดียว) → Rework → Follow-up
- **QA vs QC:** QA = process+product · QC = ตรวจ product หา fault
- **Validation vs Verification:** Validation = *right software?* · Verification = *software right?*
- **Fault → Error → Failure:** defect นิ่ง → internal state ผิด → external behavior ผิด
- **Agentic SE:** Spec → Generate → Verify → Refine · Practice vs Failure Modes (เช่น Spec-first vs Prompt-and-pray)

## ⭐ สูตรและหลัก Part 2 (25 คะแนน)
- **DFD:** ห้าม Data Store ↔ Data Store / External ↔ External / External ↔ Data Store โดยตรง, ระวัง Black hole (เข้าอย่างเดียว) / Miracle (ออกอย่างเดียว) / Balancing
- **ECP:** แบ่ง valid + invalid classes แล้วเลือกตัวแทน
- **BVA:** `min-1, min, min+1, nom, max-1, max, max+1`
- **Path Analysis:** จำนวน Independent Path = **#Decision node + 1**, ทุก path ใหม่ต้องมี **อย่างน้อย 1 edge ใหม่**
