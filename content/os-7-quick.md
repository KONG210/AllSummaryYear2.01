# OS L7 · สรุปก่อนสอบ

## 🧠 ต้องเข้าใจ
- **Race Condition:** หลายโปรเซสอ่าน/เขียน shared data พร้อมกัน ผลลัพธ์ขึ้นกับจังหวะการสลับรัน (เช่น Printer Spooler อ่าน `in=7` ชนกันแล้วเขียนทับ)
- **Busy Waiting (Spin lock)** เปลือง CPU และเสี่ยง **Priority Inversion** → แก้ด้วย **Sleep & Wakeup** (แต่เสี่ยง **Lost Wakeup** ถ้าโดนสลับก่อนหลับ) → ใช้ **Semaphore** (atomic `down`/`up`) และ **Mutex** แทน
- **Deadlock** เกิดเมื่อครบ **4 เงื่อนไขของ Coffman** (Mutual Exclusion, Hold-and-Wait, No-Preemption, Circular Wait) — ขาดข้อใดข้อหนึ่งก็ไม่เกิด

## ⭐ ต้องจำ
| หัวข้อ | สาระ |
|---|---|
| 4 เงื่อนไข Critical Region | ห้ามเข้าพร้อมกัน · ห้ามสมมติความเร็ว/จำนวน CPU · นอก region ห้ามขวาง · ห้ามรอตลอดกาล |
| Busy Waiting 5 วิธี | **Disable Interrupts** (เฉพาะ OS) · **Lock Var** (แก้ race ไม่ได้) · **Strict Alternation** (ผิดข้อ 3) · **Peterson** (ผ่านหมด แต่ได้แค่ 2 proc) · **TSL** (atomic HW instruction, หลาย proc ได้) |
| Semaphore vs Mutex | **Semaphore** = *Signaling* (`down`/`up` atomic; Binary 0/1 หรือ Counting) · **Mutex** = *Locking* (`mutex_lock`/`unlock`; 0=unlocked, อื่นๆ=locked) |
| Deadlock Modeling | **Process** (วงกลม) → **Resource** (สี่เหลี่ยม) = รอ · **Resource → Process** = ถือครอง · 1 copy/type: มี **Cycle = Deadlock** |
| 4 กลยุทธ์ Deadlock | 1) **Ostrich** (เมิน) · 2) **Detection & Recovery** · 3) **Avoidance** (Banker's) · 4) **Prevention** (ทำลาย 1 ใน 4 เงื่อนไข) |
| Detection & Recovery | 1 copy: DFS หา cycle · หลาย copy: Matrix ($E, A, C, R$, ตรวจ $R_i \le A$) · กู้คืน: **Preemption · Rollback (checkpoint) · Kill process** |
| Banker's Algorithm | อนุมัติเฉพาะคำขอที่ยังอยู่ใน **Safe State** · ใช้จริงยาก (ไม่รู้ max, proc เปลี่ยนตลอด, ทรัพยากรหายได้) |
| Prevention | โจมตี *Mutual Exclusion* (Spooling daemon) · *No-Preemption* (ทำยากกับ DB/OS table) · *Circular Wait* (**เรียงลำดับทรัพยากร**) |

## ⚠️ อย่าสับสน
- **Unsafe State ≠ Deadlock:** Unsafe แค่ไม่การันตีว่าจะรอดทุกกรณี (อาจเกิดหรือไม่เกิดก็ได้)
- **Peterson's Solution** ผ่านเงื่อนไข Critical Region ครบ แต่ยังเป็น **Busy waiting** และใช้ได้แค่ **2 processes**
- **Deadlock Detection** ตรวจเมื่อมีปัญหาแล้ว (ปล่อยให้เกิดก่อน) ≠ **Avoidance** ตรวจทุกครั้งก่อนอนุมัติ ≠ **Prevention** ออกแบบกติกาห้ามเกิดตั้งแต่ต้น
