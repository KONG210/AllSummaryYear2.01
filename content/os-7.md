# OS Lecture 7 · Synchronization and Deadlocks

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#os-7-quiz) · [ข้อสอบจำลอง OS ทั้งหมด](#exam:os) · [สรุปย่อก่อนสอบ](#os-7-quick)

> 📌 ITDS211 Computer Architecture and Operating Systems · ส่วน OS · รศ.ดร.สุดสงวน งามสุริยโรจน์ · 24 November 2026
> 🖼️ สไลด์ที่เป็นรูปล้วน (ผัง Critical regions, โค้ด Strict Alternation / Peterson / TSL / Producer-Consumer, กราฟ Resource Allocation & Banker's Algorithm ตัวอย่างตัวเลขบนสไลด์) ยังไม่มีรูปประกอบในหน้านี้ จะเติมเมื่อได้รูปเพิ่ม

## ภาพรวมของบท

**Outline:** Race Condition → Critical Regions → Mutual Exclusion with Busy Waiting → Sleep & Wakeup → Semaphore & Mutexes → Deadlocks (Modeling, Detection & Recovery, Avoidance, Prevention)

**จะได้เรียนอะไร**
- ปัญหาการสื่อสารระหว่างโปรเซส (**IPC**) และ **Race Condition** (ตัวอย่าง Printer Spooler)
- **Critical Regions** และ **4 เงื่อนไข** ของ Mutual Exclusion ที่ถูกต้อง
- วิธีแก้ด้วย **Busy Waiting** (Disabling Interrupts, Lock Variables, Strict Alternation, Peterson's Solution, **TSL**)
- วิธีแก้แบบ **Blocking** (Sleep & Wakeup, Lost Wakeup Problem, **Semaphores**, **Mutexes**)
- **Deadlock:** นิยาม, **4 เงื่อนไขของ Coffman**, กราฟจำลอง, และ **4 กลยุทธ์จัดการ** (Ostrich, Detection & Recovery, Avoidance / Banker's, Prevention)

> 🔗 ภาพใหญ่: เมื่อหลายโปรเซสทำงานพร้อมกัน (**Concurrency**) แล้วเข้าถึงข้อมูลร่วมกัน จะเกิด **Race Condition** → เราต้องใช้ **Mutual Exclusion** (จากระดับ HW อย่าง TSL สู่ระดับ OS อย่าง Semaphore/Mutex) → แต่การถือครองทรัพยากรแบบห้ามใช้ร่วมกันอาจนำไปสู่ **Deadlock** ที่ต้องป้องกัน หลีกเลี่ยง หรือตรวจจับและกู้คืน

---

## 1. Interprocess Communication & Race Condition

### 🔹 3 ปัญหาหลักของ IPC

1. **Passing information:** โปรเซสหนึ่งจะส่งข้อมูลให้อีกโปรเซสได้อย่างไร
2. **Mutual exclusion:** ทำอย่างไรไม่ให้ 2 โปรเซสขึ้นไปเข้ามายุ่งข้อมูลเดียวกันจนพัง
3. **Proper sequencing:** จัดลำดับการทำงานเมื่อมี dependency (เช่น B ต้องรอผลจาก A)

### 🔹 Race Condition

**คืออะไร?** สถานการณ์ที่ 2 โปรเซสขึ้นไปอ่านหรือเขียน **shared data** (ตัวแปรร่วมใน RAM หรือไฟล์ร่วม) พร้อมกัน แล้ว **ผลลัพธ์สุดท้ายขึ้นอยู่กับจังหวะว่าใครได้รันตอนไหน**

**ตัวอย่าง: Printer Spooler**
- มีตัวแปรร่วม `in` (ชี้ช่องว่างถัดไป สมมติเป็น **7**) และ `out` (ชี้ไฟล์ที่จะพิมพ์)
1. **Process A** อ่านค่า `in = 7` เก็บลงตัวแปรส่วนตัว `next_free_slot` → จังหวะนั้น **Clock interrupt** ตัดสลับไป **Process B**
2. **Process B** อ่าน `in` ได้ `7` เช่นกัน → เขียนชื่อไฟล์ของตนลง **slot 7** และอัปเดต `in = 8`
3. **Process A** กลับมารันต่อจากจุดเดิม → ดู `next_free_slot` ที่อ่านไว้ (`7`) แล้วเขียนชื่อไฟล์ทับ **slot 7** ของ Process B และตั้ง `in = 8`
4. **ผลลัพธ์:** ไฟล์ของ Process B หายไปตลอดกาล (ผู้ใช้ B รอหน้าเครื่องพิมพ์ไม่รู้จบ)

---

## 2. Critical Regions & Mutual Exclusion with Busy Waiting

### 🔹 Critical Region และ 4 เงื่อนไขที่ต้องรักษา

**Critical Region (Critical Section):** ส่วนของโปรแกรมที่เข้าถึง shared memory/resource ซึ่งต้องใช้ **Mutual Exclusion** กันไม่ให้โปรเซสอื่นเข้ามาพร้อมกัน

**4 เงื่อนไขของ Critical Region ที่ดี:**
1. **Mutual Exclusion:** ห้ามมี 2 โปรเซสอยู่ใน critical region พร้อมกันเด็ดขาด
2. **No Assumptions:** ห้ามสมมติเกี่ยวกับความเร็วหรือจำนวน CPU
3. **Progress:** โปรเซสที่อยู่นอก critical region ห้ามขวางไม่ให้โปรเซสอื่นเข้า
4. **Bounded Waiting:** ห้ามมีโปรเซสใดต้องรอเข้า critical region ไปตลอดกาล

### 🔹 เปรียบเทียบ 5 วิธีแบบ Busy Waiting (Spin Lock)

> **Busy Waiting:** การวนลูปเช็กตัวแปรซ้ำๆ จนกว่าค่าจะเปลี่ยน (เปลืองเวลา CPU) — Lock ที่ใช้ busy waiting เรียกว่า **Spin Lock**

| วิธี | หลักการ | ข้อดี / ข้อเสีย & เงื่อนไขที่ผ่าน |
|---|---|---|
| **1. Disabling Interrupts** | ปิด interrupt ตอนเข้า และเปิดคืนตอนออก (clock ขัดจังหวะไม่ได้ scheduler จึงไม่สลับโปรเซส) | ใช้ได้ดี **ภายใน OS** เท่านั้น · ห้ามให้ user process ใช้ (ถ้าลืมเปิดคืน ระบบค้างทั้งเครื่อง) |
| **2. Lock Variables** | ใช้ตัวแปรร่วม `lock` (0 = ว่าง, 1 = ไม่ว่าง) เช็กก่อนเข้า | **ใช้ไม่ได้จริง (แก้ Race Condition ไม่ได้)** เพราะอาจถูกสลับโปรเซสระหว่างเช็ก `lock == 0` กับตั้งค่า `lock = 1` |
| **3. Strict Alternation** | ใช้ตัวแปร `turn` สลับสิทธิ์กันเข้า (`while (turn != 0);`) | **ผิดเงื่อนไขข้อ 3** (โปรเซสที่อยู่นอก critical region ขวางอีกตัวได้ถ้ายังไม่ถึงตา) + เปลือง CPU |
| **4. Peterson's Solution** | ใช้ `turn` ร่วมกับ array `interested[]` และเรียก `enter_region` / `leave_region` | ผ่านครบทั้ง Mutual Exclusion, Progress, Bounded Waiting · **ข้อเสีย:** ยังใช้ **Busy waiting** และจำกัดแค่ **2 processes** |
| **5. TSL (Test and Set Lock)** | คำสั่งฮาร์ดแวร์ `TSL RX, LOCK` อ่านค่า `LOCK` ใส่ `RX` แล้วเขียนค่าไม่เป็นศูนย์ลง `LOCK` ในขั้นตอนเดียว (**indivisible / atomic** โดยล็อก memory bus) | ใช้ได้กับหลายโปรเซสและหลาย CPU (พึ่งพา HW) · **ข้อเสีย:** ยังเป็น **Busy waiting** |

---

## 3. Sleep & Wakeup, Semaphores, and Mutexes

### 🔹 ปัญหาของ Busy Waiting → Sleep & Wakeup

นอกจากเปลือง CPU แล้ว Busy waiting ยังทำให้เกิด **Priority Inversion Problem**: โปรเซสความสำคัญต่ำเข้า critical region อยู่ แต่ถูกโปรเซสความสำคัญสูงกว่าแย่ง CPU ไปวน spin รอ → โปรเซสต่ำเลยไม่ได้รันเพื่อมาปลดล็อก (ค้างทั้งคู่)

**แนวคิด Blocking:**
- `sleep()`: system call ให้ผู้เรียก **block** (หลับ) จนกว่าโปรเซสอื่นจะมาปลุก
- `wakeup(process)`: ปลุกโปรเซสที่ระบุ

**ตัวอย่าง Producer–Consumer Problem และ Lost Wakeup:**
- Producer ใส่ข้อมูลลง buffer (เต็ม → sleep), Consumer หยิบออก (ว่าง → sleep) ใช้ตัวแปร `count` นับจำนวนของ
- **Fatal Race Condition (Lost Wakeup):**
  1. Buffer ว่าง (`count == 0`), Consumer อ่าน `count` ได้ `0` แล้ว **ถูกสลับโปรเซส** ก่อนจะเรียก `sleep()`
  2. Producer ใส่ของลง buffer, เพิ่ม `count = 1`, แล้วส่ง `wakeup(consumer)` — แต่ Consumer **ยังไม่ได้หลับ** สัญญาณปลุกจึง **สูญหาย (lost)**
  3. Consumer กลับมารันต่อ เห็นค่า `count` ที่อ่านไว้เป็น `0` จึงเรียก `sleep()` → สุดท้าย Producer เติมจนเต็มแล้วก็ `sleep()` ตาม → **หลับถาวรทั้งคู่**
- *(แนวคิดแก้เบื้องต้น: **Wakeup waiting bit** เก็บสถานะว่าเคยมี wakeup ส่งมาตอนตื่นอยู่ แต่ยังจัดการยากเมื่อมีหลายโปรเซส)*

### 🔹 Semaphore

**คืออะไร?** ตัวแปรสำหรับนับจำนวน **wakeups ที่เก็บสะสมไว้ใช้ในอนาคต** (Signaling mechanism)

- มี 2 คำสั่งที่เป็น **Atomic action** (ตรวจค่า + เปลี่ยนค่า + หลับ ทำรวดเดียวแยกไม่ได้):
  - **`down` (sleep / wait):** ถ้าค่า `> 0` ให้ลดค่าลง 1 แล้วไปต่อ · ถ้าค่า `== 0` ให้โปรเซส **sleep**
  - **`up` (wake / signal):** เพิ่มค่าขึ้น 1 (และปลุกโปรเซสที่รออยู่)
- **2 ประเภทของ Semaphore:**
  - **Binary Semaphore:** ค่าเป็นได้แค่ `0` หรือ `1` (ใช้ทำ mutual exclusion)
  - **Counting Semaphore:** ค่าเป็นจำนวนเต็มใดๆ ใช้คุมทรัพยากรที่มีหลายชุดพร้อมกันได้ (ตั้งค่าเริ่มต้น = จำนวน instance ของทรัพยากร)

### 🔹 Mutexes (Mutual Exclusion Object)

**คืออะไร?** กลไกการล็อก (**Locking mechanism**) ที่อนุญาตให้หลาย thread ใช้ทรัพยากรเดียวกันได้ **ทีละ 1 thread เท่านั้น**

- เป็นตัวแปรร่วมที่มี **2 สถานะ**: `unlocked` (`0`) และ `locked` (ค่าอื่นที่ไม่ใช่ 0) — ใช้ 1 bit แทนได้ (ในทางปฏิบัติมักใช้ integer)
- **การใช้งาน:**
  - `mutex_lock`: ถ้า unlocked → ล็อกแล้วเข้า critical region · ถ้า locked → **block** รอจนกว่าเจ้าของจะปลด
  - `mutex_unlock`: ปลดล็อกเมื่อออกจาก critical region

> ⭐ **จำความต่าง:** **Mutex** = *Locking mechanism* (เข้า-ออกทีละคน) · **Semaphore** = *Signaling mechanism* (นับสัญญาณ/จำนวนทรัพยากร)

---

## 4. Introduction to Deadlocks & 4 Coffman Conditions

### 🔹 นิยาม Resource Deadlock

> "กลุ่มของโปรเซสจะเกิด **Deadlock** ก็ต่อเมื่อ **ทุกโปรเซสในกลุ่มต่างรอ event ที่มีเพียงโปรเซสอื่นในกลุ่มเท่านั้นที่จะทำให้เกิดขึ้นได้**"

ในทางปฏิบัติมักเป็น **Resource Deadlock**: แต่ละโปรเซสถือทรัพยากรบางอย่างไว้ แล้วรอทรัพยากรที่โปรเซสอื่นในกลุ่มถืออยู่

### 🔹 4 เงื่อนไขของ Deadlock (ต้องเกิดพร้อมกันทั้งหมด)

| เงื่อนไข | ความหมาย |
|---|---|
| **1. Mutual Exclusion** | ทรัพยากรแต่ละชิ้นถูกใช้งานได้โดย **ทีละ 1 โปรเซส** เท่านั้น (หรือว่างอยู่) |
| **2. Hold-and-Wait** | โปรเซสที่กำลังถือทรัพยากรอยู่แล้ว สามารถ **ขอทรัพยากรเพิ่ม** ได้ |
| **3. No-Preemption** | ทรัพยากรที่ถูกจัดสรรให้โปรเซสไปแล้ว **ห้ามยึดคืนกลางคัน** |
| **4. Circular Wait** | มีวงจรลูกโซ่ของโปรเซสตั้งแต่ 2 ตัวขึ้นไป ที่แต่ละตัวรอทรัพยากรที่ตัวถัดไปในวงจรถืออยู่ |

### 🔹 Deadlock Modeling (Resource Allocation Graph)

ใช้ Directed Graph ที่มีโหนด 2 ชนิด: **Process (วงกลม)** และ **Resource (สี่เหลี่ยม)**
- เส้น `Process → Resource` = โปรเซส **กำลังรอ** ทรัพยากรนั้น
- เส้น `Resource → Process` = ทรัพยากร **ถูกถือครองโดย** โปรเซสนั้น
- หากมี **Cycle (วงจร)** ในกราฟ (กรณีทรัพยากรมีอย่างละ 1 copy) = **เกิด Deadlock** (เช่น `C → T → D → U → C`)

---

## 5. Strategies for Dealing with Deadlocks

มี **4 กลยุทธ์หลัก** ในการรับมือกับ Deadlock:

### 🔹 1. The Ostrich Algorithm (เมินปัญหา)
- ทำเป็นไม่รู้ไม่ชี้ (เหมือนนกกระจอกเทศเอาหัวมุดทราย) — ยอมรับได้ถ้า Deadlock เกิดนานๆ ครั้ง และต้นทุนในการป้องกันสูงเกินไป (OS ทั่วไปจำนวนมากใช้วิธีนี้)

### 🔹 2. Deadlock Detection and Recovery

**เมื่อไหร่ควรตรวจจับ?** ทุกครั้งที่มีการขอทรัพยากร (แพงมาก), ทุกๆ กี่นาที, หรือเมื่อ **CPU utilization ตกต่ำกว่าเกณฑ์**

**การตรวจจับ (Detection):**
1. **มี 1 copy ต่อทรัพยากร:** หา Cycle ในกราฟด้วย **Depth-First Traversal** (เดินตามเส้น ถ้าเจอโหนดซ้ำใน path = มี cycle / ถ้าตันให้ลบโหนดแล้ว backtrack)
2. **มีหลาย copy ต่อทรัพยากร (Matrix-based Algorithm):**
   - ใช้ 4 องค์ประกอบ: $E$ (Existing vector), $A$ (Available vector), $C$ (Current allocation matrix), $R$ (Request matrix)
   - ความสัมพันธ์: $\sum_{i=1}^{n} C_{ij} + A_j = E_j$
   - **ขั้นตอน:** เริ่มต้นทุกโปรเซสเป็น *unmarked* → หาโปรเซส $P_i$ ที่ยัง unmarked และแถว $R_i \le A$ → สมมติให้รันจบแล้วคืนทรัพยากร ($A = A + C_i$) และ mark $P_i$ → ทำซ้ำจนหาไม่ได้ → ถ้ายังเหลือโปรเซสที่ **unmarked** = **เกิด Deadlock**

**การกู้คืน (Recovery) — 3 วิธี:**
- **Preemption:** ยึดทรัพยากรคืนชั่วคราวให้อีกโปรเซสใช้ (ขึ้นกับชนิดทรัพยากร มักทำยากหรือทำไม่ได้)
- **Rollback:** ทำ **Checkpoint** (บันทึก memory image + resource state) ไว้เป็นระยะ เมื่อเกิด deadlock ให้ย้อนกลับโปรเซสที่ถือทรัพยากรที่ต้องการ
- **Killing Processes:** ฆ่าโปรเซสในวงจรหรือที่ถือทรัพยากรอยู่ — ควรเลือกฆ่าโปรเซสที่ **รันใหม่ตั้งแต่ต้นได้โดยไม่มีผลเสีย** เช่น โปรแกรม compile

### 🔹 3. Deadlock Avoidance (Banker's Algorithm)

ตัดสินใจก่อนให้ทรัพยากรทุกครั้งว่าจะพาไปสู่สถานะที่ปลอดภัยหรือไม่:
- **Safe State:** มีลำดับการจัดสรรที่ทำให้ **ทุกโปรเซสรันจบได้หมด**
- **Unsafe State:** ไม่สามารถรับประกันได้ว่าจะจบหมด (**แต่ Unsafe state ยังไม่ใช่ Deadlock** แค่มีโอกาสเกิดได้ถ้าทุกตัวขอเต็มพิกัด)

**Banker's Algorithm:**
- เวลามีคำขอ ให้ลองสมมติว่าอนุมัติแล้วตรวจว่าสถานะใหม่เป็น Safe State ไหม (หาแถวความต้องการที่เหลือ $\le A$ แล้วสมมติให้รันจบคืน $C$ ให้ $A$ ทำซ้ำจน mark ครบทุกตัว)
- ถ้า **Safe** → อนุมัติ · ถ้า **Unsafe** → เลื่อนคำขอ (postpone/deny)

> ⚠️ **ข้อจำกัดของ Banker's Algorithm (ใช้จริงแทบไม่ได้):**
> 1. โปรเซสไม่รู้ล่วงหน้าว่าต้องใช้ทรัพยากรสูงสุดเท่าไหร่
> 2. จำนวนโปรเซสเปลี่ยนแปลงตลอดเวลา
> 3. ทรัพยากรที่มีอยู่สามารถหายไปกะทันหันได้ (เช่น ฮาร์ดแวร์พัง)

### 🔹 4. Deadlock Prevention

ป้องกันเชิงโครงสร้างโดย **ทำลาย 1 ใน 4 เงื่อนไขของ Coffman** ไม่ให้เกิดขึ้นได้:

| เงื่อนไขที่โจมตี | วิธีทำลาย | ข้อจำกัดในทางปฏิบัติ |
|---|---|---|
| **1. Mutual Exclusion** | ใช้ **Spooling Daemon** (เช่น Printer spooler) เป็นตัวกลางรับงานจากหลายโปรเซสแทนการให้จับอุปกรณ์ตรงๆ | ถ้าพื้นที่ spool เต็มจากไฟล์ที่ยังไม่สมบูรณ์ 2 ไฟล์พร้อมกัน ก็ยังเกิด deadlock บนดิสก์ได้ (แนวทางปฏิบัติ: หลีกเลี่ยงการจองทรัพยากรจนกว่าจะจำเป็นจริงๆ) |
| **2. Hold-and-Wait** | บังคับให้ขอทรัพยากรทั้งหมดทีเดียวก่อนเริ่ม หรือปล่อยของเก่าก่อนขอใหม่ | ใช้งานทรัพยากรไม่คุ้มค่า และคาดเดาทรัพยากรล่วงหน้ายาก |
| **3. No-Preemption** | ยึดทรัพยากรคืนกลางคัน | หลายอย่างยึดคืนไม่ได้ (เช่น database record หรือตารางใน OS) |
| **4. Circular Wait** | **กำหนดลำดับหมายเลขทรัพยากร (Resource Ordering)** บังคับให้ขอเรียงจากเลขน้อยไปมากเท่านั้น (ตัวที่ถือเลขสูงสุดจะทำงานจบได้เสมอ) | การจัดลำดับเดียวให้เหมาะกับทุกโปรเซสเป็นไปได้ยาก |
