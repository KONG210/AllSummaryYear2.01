# OS L6 · สรุปก่อนสอบ

## 🧠 ต้องเข้าใจ
- **Seek time** (เลื่อนหัวอ่านไป cylinder) ใช้เวลานานที่สุดเทียบกับ Rotational delay และ Transfer time → อัลกอริทึม **Disk Scheduling** จึงเน้นลด Seek time
- **Programmed I/O** (CPU polling / ก๊อปปี้ทีละ byte) เปลือง CPU → **Interrupt-driven I/O** (สลับไปทำอย่างอื่นรอ interrupt) → **DMA** (ให้ DMA controller โอนเข้า RAM เอง แล้วค่อย interrupt CPU ตอนจบทีเดียว)
- **Block Size Trade-off:** ใหญ่ไป = เปลืองพื้นที่ (waste space) · เล็กไป = อ่านหลายรอบ เสียเวลา (waste time / data rate ต่ำ)

## ⭐ ต้องจำ
| หัวข้อ | สาระ |
|---|---|
| Disk Organization | **Cylinder → Track → Sector** (CHS) · **Zones** (>16 zones, จำนวน sector/track ต่างกัน) · **LBA** (เลข block เชิงเส้น) · **Overlapped seeks** (seek พร้อมกันได้ แต่ transfer เข้า RAM ทีละ 1) |
| Disk Formatting | Sector = Preamble + Data (512B) + ECC + Spare → **Formatted < Raw capacity** · **Cylinder skew** (แก้ seek time) · **Interleaving** (แก้ transfer time) · **GPT** สูงสุด 9.4 ZB |
| Free Space Tracking | **Linked list** (dynamic, เก็บใน free block, หา contiguous ยาก) vs **Bitmap** (static, มักเล็กกว่าจนกว่าดิสก์จะใกล้เต็ม) |
| I/O Devices | **Block** (fixed-size, addressable: HDD, flash) · **Character** (stream, ไม่ addressable, ไม่มี seek: printer, NIC, mouse) · **Clocks** (interrupt ตามเวลา) |
| Controller Registers | **Control** · **Status** · **Data** |
| CPU Communication | **Port-mapped** (`IN`/`OUT`, แยก address space) vs **Memory-mapped** (ใช้ address ร่วม RAM, ต้องระวัง selective caching) |
| DMA Modes & ปัญหา | **Word-at-a-time** (ช้า, steal bus cycle) vs **Block/Burst** (เร็ว, CPU รอนาน) · ปัญหา: **Cache Coherence** (ต้อง flush/invalidate cache) |
| I/O Software Layers | User → **Device-independent SW** (Uniform interface, Buffering, Error, Dedicated alloc, Block size) → **Device drivers** → HW |

## 🔢 Disk Scheduling (ตัวอย่าง: หัวอ่านเริ่มที่ 11, คำขอ `11, 1, 36, 16, 34, 9, 12`)
1. **FCFS:** ตามคิว `11→1→36→16→34→9→12` = **111 cylinders**
2. **SSF:** ใกล้สุดก่อน `11→12→9→16→1→34→36` = **61 cylinders** · ระวัง **Starvation** (คำขอขอบๆ อด)
3. **Elevator (SCAN):** ไปสุดทางแล้วกลับทิศ (ขึ้นก่อน) `11→12→16→34→36→9→1` = **60 cylinders** · **ไม่ Starvation**, upper bound = **2 × จำนวน cylinders**

## ⚠️ อย่าสับสน
- **Cylinder Skew** แก้ *Seek time* (เยื้อง sector 0 ข้าม track) ≠ **Interleaving** แก้ *Transfer time* (เว้นเลข sector ใน track เดียวกัน)
- **Controller Cache** (ฮาร์ดแวร์อ่านล่วงหน้า) ≠ **OS Cache**
- **Buffering** ดีต่อประสิทธิภาพ แต่ถ้า **buffer ซ้อนหลายชั้นเกินไป** ประสิทธิภาพจะตกลง
