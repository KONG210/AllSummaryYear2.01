# Final · Part 1.2 สรุปก่อนสอบ: Design & Architecture (การออกแบบสถาปัตยกรรม)

## 📌 องค์ประกอบสำคัญที่ออกสอบ
- **2 ระดับการออกแบบ:** **Architectural (High-level) Design (ออกแบบสถาปัตยกรรมระดับสูง)** + **Detailed Design (ออกแบบเชิงรายละเอียด — มาจาก Requirements ความต้องการ & Architecture สถาปัตยกรรม)**
- **6 Architectural Styles (รูปแบบสถาปัตยกรรม):** Batch sequential & Pipe-and-filter (ชุดต่อเนื่องและท่อส่ง-ตัวกรอง) · Data-centered (ศูนย์กลางข้อมูล) · Layered (แบ่งชั้น) · Client-Server (ผู้รับ-ผู้ให้บริการ) · Microservice (บริการย่อยอิสระ) · Call and Return (เรียกใช้และส่งค่ากลับ)
- **Flow Characteristics (ลักษณะการไหล):** Transform flow (ไหลแบบแปลงรูป) vs Transaction flow (ไหลแบบรายการคำสั่ง/แตกแขนง) → **Structure Chart (แผนภูมิโครงสร้าง)** ที่มี Data couple (คู่ข้อมูล) & Control couple (คู่สัญญาณควบคุม)
- **Modularity (การแบ่งโมดูล) 4 ระดับ:** Modules (โมดูล) → Objects (ออบเจกต์) → Components (คอมโพเนนต์) → Services (เซอร์วิส)
- **Modularity 5 หลัก:** Small modules (โมดูลเล็ก) · Information hiding (ซ่อนรายละเอียดภายใน) · Least privilege (สิทธิ์น้อยสุดเท่าที่จำเป็น) · **Loose Coupling (พึ่งพาระหว่างโมดูลต่ำ)** · **Strong/High Cohesion (สอดคล้องภายในสูง)**

## ⭐ ตารางจำ Design Principles (หลักการออกแบบ 7 ข้อ) & Aesthetic (สุนทรียศาสตร์ 4 ข้อ)
| กลุ่ม | หัวข้อย่อย |
|---|---|
| **Basic Principles (หลักการพื้นฐาน 4)** | Feasibility (ความเป็นไปได้) · Adequacy (ความเพียงพอ) · Changeability (แก้ไขง่าย) · Economy (คุ้มค่าประหยัด) |
| **Implementability (ความสามารถในการนำไปสร้างจริง 3)** | Simplicity (เรียบง่าย) · Design *with* reuse (นำของเดิมมาใช้ซ้ำ) · Design *for* reuse (ออกแบบให้คนอื่นใช้ซ้ำต่อได้) |
| **Aesthetic (สุนทรียศาสตร์เชิงวิศวกรรม 4)** | **Beauty** (โครงสร้างเรียบง่าย **ไม่ใช่ UI**) · **Symmetry** (สมมาตรสม่ำเสมอ) · **Balance** (สมดุล เลี่ยง **God classes — คลาสที่ทำทุกอย่างคนเดียว**) · **Proportion** (สัดส่วนพอดี ไม่ใหญ่/เล็กไป) |
