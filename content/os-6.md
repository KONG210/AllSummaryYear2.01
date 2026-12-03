# OS Lecture 6 · Disk and I/O Management

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#os-6-quiz) · [ข้อสอบจำลอง OS ทั้งหมด](#exam:os) · [สรุปย่อก่อนสอบ](#os-6-quick)

> 📌 ITDS211 Computer Architecture and Operating Systems · ส่วน OS · รศ.ดร.สุดสงวน งามสุริยโรจน์ · 24 November 2026
> 🖼️ สไลด์ที่เป็นรูปล้วน (Different Levels of RAIDs, กราฟ Block Size vs Efficiency, Typical Data Rates, Interrupt Vector diagram, I/O Software Layers, Summary of the Layers) ยังไม่มีรูปประกอบในหน้านี้ จะเติมเมื่อได้รูปเพิ่ม

## ภาพรวมของบท

> ⚡ **สรุป 10 วิ:** ดิสก์ช้ากว่า CPU มหาศาลเพราะ **Seek Time** — OS จึงใช้ **Disk Arm Scheduling** (FIFO/SSF/Elevator) ลดระยะขยับหัวอ่าน, ติดตามพื้นที่ว่างด้วย **Linked List หรือ Bitmap**, ปล่อยให้ **DMA + Interrupts** โอนข้อมูลแทน CPU เพื่อไม่ให้ Busy Wait, และจัดชั้น **I/O Software Layers** ให้โปรแกรมเรียกใช้อุปกรณ์ได้แบบเป็นอิสระจากฮาร์ดแวร์

**Outline:** Disk Hardware → Disk Formatting → Disk Arm Scheduling Algorithms → Disk Space Management → I/O Device Management

**จะได้เรียนอะไร**
- โครงสร้างฮาร์ดแวร์ของดิสก์ (**CHS, Zones, LBA, Overlapped Seeks, RAID**)
- การฟอร์แมตดิสก์ระดับล่างและระดับสูง (**Sector Format, Cylinder Skew, Interleaving, Partitioning / GPT**)
- อัลกอริทึมจัดตารางแขนอ่านดิสก์ (**FCFS, SSF, Elevator/SCAN**) เพื่อลด **Seek time**
- การจัดการพื้นที่ว่างบนดิสก์ (**Block size trade-off, Linked List vs Bitmap, Disk Quotas**)
- การจัดการอุปกรณ์ I/O (**Block vs Character devices, Port-mapped vs Memory-mapped I/O, DMA, Interrupts, I/O Software Layers**)

> 🔗 ภาพใหญ่: ไฟล์ต้องถูกเก็บอย่างถาวร (**Persistence**) บนฮาร์ดแวร์ที่มีความเร็วต่างจาก CPU/RAM มหาศาล → OS ต้องเข้าใจโครงสร้างดิสก์, ลดเวลาขยับหัวอ่านด้วย **Disk Scheduling**, ติดตามพื้นที่ว่าง, และซ่อนความแตกต่างของอุปกรณ์ I/O ผ่าน **Controllers, DMA, Interrupts และ I/O Software Layers**

---

## 1. Disk Hardware

### 🔹 ประเภทของ Secondary Storage

- **Magnetic disks (HDD):** ยังเป็นตัวเลือกที่นิยมที่สุด (so far) ในการเก็บข้อมูลถาวร
- **Optical disks:** DVDs และ Blu-rays
- **Solid-state drive (SSD):** ใช้หน่วยความจำแฟลช ไม่มีชิ้นส่วนหมุน

### 🔹 Disk Organization (โครงสร้างทางกายภาพ)

**คืออะไร?** โครงสร้างภายในจานแม่เหล็กของ HDD แบ่งเป็นลำดับชั้น

- จานดิสก์จัดเรียงเป็น **Cylinders** (ทรงกระบอกแนวตั้งข้ามทุกจาน)
- แต่ละ Cylinder แบ่งเป็น **Tracks** (วงกลมบนแต่ละหน้าจาน)
- แต่ละ Track บรรจุ **Sectors** (ส่วนย่อยที่เก็บข้อมูล)
- การเข้าถึง Sector แบบดั้งเดิมต้องระบุพิกัด 3 ค่า: **Cylinder–Head–Sector (CHS scheme)**
- **Zones:** Track ที่อยู่คนละโซน (วงนอก vs วงใน) มีจำนวน Sector ต่อ Track ไม่เท่ากัน — ฮาร์ดดิสก์ทั่วไปมักมีมากกว่า **16 zones**

### 🔹 Hard Disk Controllers

ฮาร์ดดิสก์สมัยใหม่มี Controller ในตัว เช่น **IDE (Integrated Drive Electronics)** และ **SATA (Serial ATA)** ซึ่งช่วยให้ interface ระดับสูงและความสามารถเสริม:

| ความสามารถ | คำอธิบาย |
|---|---|
| **Overlapped Seeks** | สั่งให้ 2 ไดรฟ์ขึ้นไป **seek พร้อมกัน** ได้ แต่การ **transfer ข้อมูลเข้า RAM** ผ่าน controller ยังทำได้ **ทีละ 1 ไดรฟ์** |
| **Virtual Geometry** | ซ่อนรายละเอียดความซับซ้อนของจำนวน sector ที่ต่างกันในแต่ละ zone จาก OS |
| **Logical Block Addressing (LBA)** | แทนที่ระบบ CHS ที่ยุ่งยาก ด้วยการอ้างอิงเป็น **เลข block เชิงเส้น (linear block number)** เช่น block 0, 1, 2, ... |

### 🔹 RAID (Redundant Array of Independent Disks)

**คืออะไร?** วิธีการเก็บข้อมูลชุดเดียวกันกระจายข้ามหลายไดรฟ์ โดยมี **RAID controller** ซ่อนความซับซ้อนของไดรฟ์หลายตัวไว้

- **Higher performance:** ทำ **Parallel I/O** อ่าน/เขียนหลายไดรฟ์พร้อมกันได้
- **Better reliability:** มี **Redundancy และ Recovery** กู้คืนข้อมูลได้เมื่อไดรฟ์ใดไดรฟ์หนึ่งเสีย

---

## 2. Disk Formatting

### 🔹 Low-Level Formatting & Sector Format

ก่อนใช้งานจริง แผ่นจาน (platter) ต้องถูกฟอร์แมตแบ่งเป็น sector ซึ่งประกอบด้วย:
- **Preamble:** ส่วนนำบอกจุดเริ่มต้นของ sector
- **Data:** ข้อมูลจริง (ปกติขนาด **512 bytes**)
- **ECC (Error-Correcting Code):** รหัสตรวจและแก้ข้อผิดพลาด (ขนาดขึ้นอยู่กับผู้ผลิต)
- **Spare sectors:** sector สำรองไว้ใช้งานกรณีเกิด bad sector

> ⭐ **ข้อสังเกต:** เพราะต้องเสียพื้นที่ให้ Preamble, ECC และ Spare sectors ทำให้ **Formatted capacity น้อยกว่า Raw capacity เสมอ**

### 🔹 Cylinder Skew และ Interleaving

| เทคนิค | แก้ปัญหาอะไร? | หลักการทำงาน |
|---|---|---|
| **Cylinder Skew** | **Seek time** (เวลาขยับหัวอ่านข้าม track) | เลื่อนตำแหน่ง **sector 0** ของแต่ละ track ให้เยื้องจาก track ก่อนหน้า เพื่อให้เวลาหัวอ่านขยับข้าม track มาถึง จะเจอ sector 0 พอดี ไม่ต้องรอหมุนครบรอบ (มี *head skew* ด้วย แต่น้อยมาก) |
| **Interleaving Sector Numbers** | **Transfer time** (เวลาก๊อปปี้เข้า RAM) | เรียงหมายเลข sector บน track แบบ **เว้นข้ามช่อง** เพื่อให้ controller ก๊อปปี้ข้อมูลจาก buffer ลง main memory ทันก่อนที่หัวอ่านจะหมุนผ่าน sector ถัดไป |

### 🔹 Partitioning และ High-Level Formatting

1. **Partitioning:** หลัง low-level format จะแบ่งดิสก์เป็นส่วนๆ (**Partition**) แต่ละ partition ทำตัวเสมือนดิสก์แยกอิสระ โดยเก็บข้อมูลไว้ใน **Partition Table**
   - ตัวอย่าง: **GPT (GUID Partition Table)** รองรับขนาดดิสก์ได้สูงสุดถึง **9.4 ZB**
2. **High-Level Formatting:** สร้างระบบไฟล์ (File System) ลงในแต่ละ partition เพื่อพร้อมเก็บไฟล์

---

## 3. Disk Arm Scheduling Algorithms

### 🔹 ปัจจัยของเวลา Read / Write

เวลาในการอ่านหรือเขียนดิสก์ขึ้นอยู่กับ **3 ปัจจัย**:

1. **Seek time:** เวลาในการเลื่อนแขนหัวอ่านไปยัง **cylinder** ที่ต้องการ (**ใช้เวลามากที่สุด / dominates**)
2. **Rotational delay:** เวลาที่รอให้ **sector** ที่ต้องการหมุนมาอยู่ใต้หัวอ่าน
3. **Data transfer time:** เวลาในการถ่ายโอนข้อมูลเข้า/ออกจากดิสก์

> ⭐ เพราะ **Seek time ใหญ่กว่าปัจจัยอื่นมาก** การจัดตารางของ disk driver จึงมุ่งเน้นไปที่ **การลด Seek time**

### 🔹 เปรียบเทียบ 3 อัลกอริทึมหลัก

**โจทย์ตัวอย่างจากสไลด์:** แขนหัวอ่านอยู่ที่ cylinder **11** และมีคำขอ (requests) เข้ามาตามลำดับ: `11, 1, 36, 16, 34, 9, 12`

| อัลกอริทึม | หลักการทำงาน | ลำดับที่ให้บริการ (จากตัวอย่าง) | ระยะทางรวม (Arm Motion) | ข้อดี / ข้อเสีย |
|---|---|---|---|---|
| **FCFS** (First Come First Served) | บริการตามลำดับที่เข้ามาก่อน | `11 → 1 → 36 → 16 → 34 → 9 → 12` | `10 + 35 + 20 + 18 + 25 + 3` = **111 cylinders** | ยุติธรรม ไม่เกิด starvation แต่วิ่งไปมาไกลมาก (Seek time สูง) |
| **SSF** (Shortest Seek First) | เลือกคำขอที่อยู่ **ใกล้หัวอ่านที่สุด** ก่อน | `11 → 12 → 9 → 16 → 1 → 34 → 36` | `1 + 3 + 7 + 15 + 33 + 2` = **61 cylinders** | ลดระยะทางได้มาก แต่เกิด **Starvation** ได้ง่าย (คำขอที่อยู่ขอบๆ เช่น 1, 34, 36 อาจไม่ได้ถูกบริการถ้ามีคำขอใหม่แถวกลาง เช่น 8, 13, 6 เข้ามาเรื่อยๆ) |
| **Elevator (SCAN)** | วิ่งขึ้น (หรือลง) ไปเรื่อยๆ จนสุดคำขอในทิศทางนั้น แล้วค่อย **กลับทิศ** | *(สมมติวิ่งขึ้นก่อน)* `11 → 12 → 16 → 34 → 36 → 9 → 1` | `1 + 4 + 18 + 2 + 27 + 8` = **60 cylinders** | **ไม่เกิด Starvation**, มีขอบเขตบน (upper bound) แน่นอนคือ **2 × จำนวน cylinders** (มักขยับมากกว่า SSF ในภาพรวม แต่ยุติธรรมกว่า) |

> 🧮 **ตัวอย่างคำนวณ 1 (โจทย์จริง HW5 ข้อ 1 — Disk Arm Scheduling):**
> มีลำดับ Disk Requests ดังนี้: `8, 1, 33, 16, 28, 9, 12` โดยแขนหัวอ่านเริ่มต้นที่ Track **`8`**
> จงคำนวณจำนวน **Arm Movement** รวมสำหรับ (1) **FIFO**, (2) **Shortest Seek First (SSF)** และ (3) **Elevator Algorithm**

<details>
<summary>คลิกดูวิธีทำทีละขั้น</summary>

*(เรียงคำขอที่เหลือจากน้อยไปมากเพื่อช่วยดูง่าย: `1, [8], 9, 12, 16, 28, 33`)*

**1) FIFO (First In, First Out)** — บริการตามลำดับคำขอที่เข้ามา:
- ลำดับ: `8 → 1 → 33 → 16 → 28 → 9 → 12`
- คำนวณระยะแต่ละช่วง:
  - `|8 − 1| = 7`
  - `|1 − 33| = 32`
  - `|33 − 16| = 17`
  - `|16 − 28| = 12`
  - `|28 − 9| = 19`
  - `|9 − 12| = 3`
- **รวม FIFO:** `7 + 32 + 17 + 12 + 19 + 3` = **90 tracks**

**2) Shortest Seek First (SSF)** — เลือก Track ที่อยู่ใกล้หัวอ่านปัจจุบันที่สุดเสมอ:
- จาก `8`: ใกล้สุดคือ `9` (ห่าง 1, เทียบกับ `1` ห่าง 7)
- จาก `9`: ใกล้สุดคือ `12` (ห่าง 3)
- จาก `12`: ใกล้สุดคือ `16` (ห่าง 4)
- จาก `16`: ใกล้สุดคือ `28` (ห่าง 12, เทียบกับ `1` ห่าง 15)
- จาก `28`: ใกล้สุดคือ `33` (ห่าง 5)
- จาก `33`: เหลือตัวสุดท้ายคือ `1` (ห่าง 32)
- ลำดับ: `8 → 9 → 12 → 16 → 28 → 33 → 1`
- **รวม SSF:** `1 + 3 + 4 + 12 + 5 + 32` = **57 tracks** *(เช็กลัด: `(33 − 8) + (33 − 1) = 25 + 32 = 57`)*

**3) Elevator Algorithm** *(ระวัง! ผลลัพธ์ขึ้นอยู่กับทิศทางเริ่มต้นของหัวอ่าน ควรระบุสมมติฐานให้ชัดในข้อสอบ)*:
- **กรณี A: เริ่มวิ่งขึ้น (UP — ไปเลขมากก่อน ตามตัวอย่างในสไลด์)**
  - ลำดับ: `8 → 9 → 12 → 16 → 28 → 33 → 1`
  - ระยะแต่ละช่วง: `1 + 3 + 4 + 12 + 5 + 32`
  - **รวม Elevator (UP):** **57 tracks** *(เช็กลัด: `(33 − 8) + (33 − 1) = 25 + 32 = 57`)*
- **กรณี B: เริ่มวิ่งลง (DOWN — ไปเลขน้อยก่อน)**
  - ลำดับ: `8 → 1 → 9 → 12 → 16 → 28 → 33`
  - ระยะแต่ละช่วง: `|8 − 1| + |1 − 9| + |9 − 12| + |12 − 16| + |16 − 28| + |28 − 33| = 7 + 8 + 3 + 4 + 12 + 5`
  - **รวม Elevator (DOWN):** **39 tracks** *(เช็กลัด: `(8 − 1) + (33 − 1) = 7 + 32 = 39`)*

**สรุป:** FIFO = **90** · SSF = **57** · Elevator = **57 (UP)** หรือ **39 (DOWN)**

</details>

### 🔹 ข้อควรรู้เพิ่มเติมของ Disk Driver & Controller

- **One seek for multiple requests:** ถ้ามีหลายคำขออยู่ใน **cylinder เดียวกัน** driver ควรบริการให้จบใน seek เดียว
- **Controller Cache:** controller มักอ่านและ cache หลาย sector ล่วงหน้าเกินกว่าที่ขอ (คนละตัวกับ OS cache)
- **ข้อสมมติฐานสำคัญ (Important assumptions):**
  - *Seek time ยาวกว่า Rotational delay* (ถ้า seek เร็วกว่า rotational delay การจัดตารางอาจเปลี่ยน)
  - *Real disk geometry ตรงกับ Virtual geometry* (ถ้า driver ไม่รู้ geometry จริง อัลกอริทึมอาจไม่แม่นยำ)

---

## 4. Disk Space Management

### 🔹 Block Size Trade-off

File system ทุกตัวหั่นไฟล์ออกเป็น **Fixed-size blocks** ที่ไม่จำเป็นต้องอยู่ติดกัน การเลือกขนาด Block มีผลโดยตรง:
- **ใหญ่เกินไป (Too large):** **Waste space** (ไฟล์เล็กๆ เช่น 4 KB เก็บใน block ใหญ่ทำให้เกิดพื้นที่เหลือทิ้งภายใน block สูง — Disk space efficiency ต่ำ)
- **เล็กเกินไป (Too small):** **Waste time** (ไฟล์หนึ่งต้องกระจายหลาย block ทำให้ต้อง seek และอ่านหลายรอบ — Data rate ต่ำ)

### 🔹 การติดตามพื้นที่ว่าง (Keeping Track of Free Blocks)

| วิธี | หลักการและลักษณะ | ข้อดี / ข้อเสีย |
|---|---|---|
| **Linked List** | เก็บ address ของ block ว่างไว้ในตัว free disk blocks เอง | • ขนาด **Dynamic** (หดลงเมื่อดิสก์ถูกใช้งานมากขึ้น)<br>• ไม่เสียพื้นที่เพิ่ม (เพราะใช้ free block เก็บ และนำไปใช้ต่อได้เมื่อรายการหดลง)<br>• เก็บแค่ **1 block** ของ address ใน memory ก็พอจัดสรรได้<br>• หาพื้นที่ต่อเนื่อง (**contiguous space**) ได้ยาก |
| **Bitmap** | ใช้ 1 bit แทน 1 block (ว่าง = 1, ใช้แล้ว = 0 หรือกลับกัน) | • ขนาด **Static** แต่มัก **เล็กกว่า Linked List** มาก<br>• เมื่อดิสก์ใกล้เต็มมากๆ Linked List อาจหดจนเล็กกว่า Bitmap ได้ |

> 🧮 **ตัวอย่างคำนวณ 2 (โจทย์จริง HW5 ข้อ 2 — Free Space Management: Linked List vs Bitmap):**
> ถ้า **Block size = 4 KB** และ **Disk block number = 32 bits** สำหรับดิสก์ขนาด **256 GB** (สมมติกรณีดิสก์ว่างทั้งหมด)
> จงหาจำนวน Blocks ที่ต้องใช้เก็บรายการ Free blocks เมื่อใช้ (1) **Linked List** และ (2) **Bitmap**

<details>
<summary>คลิกดูวิธีทำทีละขั้น</summary>

**ขั้นที่ 0: หาจำนวน Block ทั้งหมดของดิสก์ (แปลงเป็นเลขยกกำลังฐาน 2)**
- `Disk Size = 256 GB = 2^8 × 2^30 bytes = 2^38 bytes`
- `Block Size = 4 KB = 2^2 × 2^10 bytes = 2^12 bytes`
- `Block Number Size = 32 bits = 4 bytes = 2^2 bytes`
```
Total Disk Blocks = 2^38 ÷ 2^12 = 2^26 blocks = 67,108,864 blocks
```

**1) วิธี Linked List (กรณีดิสก์ว่างทั้งหมด — Worst Case):**
- 1 Block ขนาด `4,096 bytes` เก็บ Block number ขนาด `4 bytes` ได้ทั้งหมด `4,096 ÷ 4 = 1,024` ช่อง
- **จุดสำคัญตามหนังสือ Tanenbaum:** ต้องกันไว้ **1 ช่องสุดท้าย** ในแต่ละ block สำหรับเป็น **pointer ชี้ไป linked-list block ถัดไป**
- ดังนั้น 1 block เก็บหมายเลขของ Free block ได้จริง = `1,024 − 1 = 1,023` รายการ
```
จำนวน Blocks สำหรับ Linked List = ceil(67,108,864 ÷ 1,023)
                                = ceil(65,600.0625...)
                                = 65,601 blocks
```
*(ตรวจหารลงตัว: `65,600 × 1,023 = 67,108,800`, เศษ `64` รายการ → ต้องใช้เพิ่มอีก 1 block รวมเป็น **65,601 blocks** · หมายเหตุ: หากคิดแบบประมาณไม่หักช่อง pointer จะได้ `2^26 ÷ 2^10 = 2^16 = 65,536 blocks`)*

**2) วิธี Bitmap:**
- ใช้ **1 bit ต่อ 1 block** → ต้องใช้พื้นที่รวม `2^26 bits`
- แปลงเป็น Bytes (`÷ 8 = ÷ 2^3`): `2^26 ÷ 2^3 = 2^23 bytes (= 8 MB)`
- แปลงเป็นจำนวน Blocks (`÷ 4 KB = ÷ 2^12 bytes`):
```
จำนวน Blocks สำหรับ Bitmap = 2^23 ÷ 2^12
                           = 2^11 blocks
                           = 2,048 blocks
```
*(คิดอีกแบบ: 1 block = `4,096 × 8 = 32,768 bits = 2^15 bits` → `2^26 ÷ 2^15 = 2^11 = 2,048 blocks`)*

**สรุปเปรียบเทียบ:** เมื่อดิสก์ว่าง **Bitmap (2,048 blocks)** ประหยัดกว่า **Linked List (65,601 blocks)** ถึงประมาณ **32 เท่า**! (Linked List จะเล็กกว่า Bitmap ก็ต่อเมื่อดิสก์เกือบเต็มจนเหลือพื้นที่ว่างน้อยกว่า ~3.1%)

</details>

### 🔹 Disk Quotas

- OS สามารถจำกัดพื้นที่ใช้งานดิสก์ของแต่ละผู้ใช้ได้ โดยเก็บยอดใช้งานและขีดจำกัดไว้ใน **Quota table** (per-user basis)

---

## 5. I/O Device Management

### 🔹 ประเภทของ I/O Devices

| ประเภท | ลักษณะสำคัญ | ตัวอย่าง |
|---|---|---|
| **Block devices** | เก็บข้อมูลเป็น **fixed-size blocks**, แต่ละ block มี address ของตัวเอง, อ่าน/เขียนแต่ละ block แยกอิสระได้ | Hard disks, Blu-ray discs, Flash drives |
| **Character devices** | รับ/ส่งข้อมูลเป็น **stream of characters**, **ไม่ addressable** และ **ไม่มี seek operation** | Printers, Network interfaces (NIC), Mice |
| **อื่นๆ (เช่น Clocks)** | ไม่ใช่ทั้ง block และ character — สร้าง **interrupt** ตามช่วงเวลาที่กำหนดแน่นอน | System Clocks / Timers |

> 📌 อุปกรณ์ I/O มีความเร็ว (Data rates) แตกต่างกันมหาศาล ตั้งแต่ระดับหลัก bytes/sec (keyboard/mouse) ไปจนถึงหลัก GB/sec (disk/network)

### 🔹 Device Controllers และ CPU Communication

อุปกรณ์ I/O ส่วนใหญ่มี 2 ส่วน: **ตัวอุปกรณ์เชิงกล (Mechanical)** และ **Device Controller เชิงอิเล็กทรอนิกส์** (เช่น Disk controller แปลง serial bit stream ที่มี Preamble + Content + ECC ให้เป็น block of bytes ใน RAM)

แต่ละ Controller มี **3 Registers** ไว้สื่อสารกับ CPU:
1. **Control register** (รับคำสั่ง)
2. **Status register** (บอกสถานะพร้อม/ไม่พร้อม)
3. **Data register** (buffer พักข้อมูล)

**วิธีที่ CPU สื่อสารกับ Register (2 + 1 วิธี):**

| วิธี | หลักการทำงาน | ข้อดี / ข้อเสีย |
|---|---|---|
| **Port-mapped I/O** | กำหนด **I/O port number** แยกจาก address space ของ RAM ใช้คำสั่งเฉพาะ เช่น `IN REG, PORT`, `OUT PORT, REG` | **ข้อดี:** ไม่กินพื้นที่ address ของ memory (เหมาะกับ address space เล็ก)<br>**ข้อเสีย:** ต้องเพิ่มคำสั่งพิเศษใน CPU (`IN`/`OUT`) และ abstraction แย่กว่า |
| **Memory-mapped I/O** | Map register ทั้งหมดเข้าสู่ **memory address space** เดียวกับ RAM (ใช้คำสั่ง `MOV` ปกติได้เลย) | **ข้อดี:** ไม่ต้องมีคำสั่งพิเศษ, abstraction ดีกว่า<br>**ข้อเสีย:** การทำ **Caching** ต้องเลือกเฉพาะจุด (ห้าม cache register I/O), และจัดการ **Multiple buses** ซับซ้อนขึ้น (ต้องลอง memory bus ก่อน/snoop/forward ที่ memory controller) |
| **Hybrid** | ผสมทั้งสองแบบ (เช่น ใช้ memory-mapped กับ data buffer และ port-mapped กับ control) | ยืดหยุ่นตามสถาปัตยกรรม |

### 🔹 Direct Memory Access (DMA)

**ปัญหาของ Programmed I/O (ไม่มี DMA):** CPU ต้องคอยวนอ่านข้อมูลจาก buffer ของ controller ทีละ byte (หรือ word) มาลง RAM เอง → **CPU ถูกยึดเต็มเวลา (fully occupied)** ตลอดการทำงาน

**วิธีแก้ด้วย DMA:** ให้ **DMA Controller** (มักอยู่บน mainboard) ถ่ายโอนข้อมูลระหว่าง I/O device กับ RAM โดยตรงแทน CPU:
1. CPU สั่งงานไปยัง disk controller ผ่าน DMA controller (บอกที่อยู่ต้นทาง/ปลายทางและขนาด)
2. เมื่อข้อมูลพร้อม DMA controller จัดการโอนเข้า RAM เองจนครบ (รับ acknowledge วนไป)
3. เมื่อเสร็จสิ้นทั้งหมด DMA จึงส่ง **Interrupt** แจ้ง CPU เพียงครั้งเดียว

**โหมดการทำงานของ DMA:**
- **Word-at-a-time mode:** โอนทีละ word — ช้ากว่า แต่ **steal bus cycle** จาก CPU แค่เป็นครั้งคราว
- **Block (Burst) mode:** โอนรวดเดียวทั้งก้อน — เร็วกว่า แต่ทำให้ CPU ต้องรอ bus นาน

**ข้อดี/ข้อเสียของ DMA:** ปลดปล่อย CPU ให้ไปทำงานอื่นได้ (Pros) แต่เพิ่มต้นทุนฮาร์ดแวร์ และเกิดปัญหา **Cache Coherence** ต้อง flush/invalidate cache ก่อน-หลัง DMA (Cons)

### 🔹 Interrupts

1. อุปกรณ์ส่งสัญญาณบน bus line จนกว่า CPU จะบริการ
2. **Interrupt Controller** รับสัญญาณแล้วส่งต่อให้ CPU พร้อม **Device Number**
3. CPU ใช้ device number ไปเปิดตาราง **Interrupt Vector** เพื่อหาที่อยู่ของ **Interrupt Service Routine (ISR)** แล้วกระโดดไปทำงาน
4. เมื่อจบ Controller จะได้รับสัญญาณว่าพร้อมรับ interrupt ถัดไปได้

### 🔹 I/O Software: เป้าหมาย, วิธีทำงาน และลำดับชั้น

**เป้าหมายของ I/O Software (Goals):**
- **Device independence:** เขียนโปรแกรมเข้าถึงอุปกรณ์ได้โดยไม่ต้องระบุรุ่น/ชนิดเฉพาะ
- **Uniform naming:** ตั้งชื่ออุปกรณ์ด้วย string หรือตัวเลขเรียบง่าย (เช่น `/dev/disk0`)
- **Error handling:** ตรวจจับและกู้คืนข้อผิดพลาดที่ **ระดับต่ำที่สุดเท่าที่เป็นไปได้** (ตัวเลือกการจัดการ: แสดง error, คืน error code, retry, ignore, หรือ kill process)
- **Synchronous & Asynchronous transfers**
- **Buffering:** จัดการพักข้อมูลตามข้อจำกัดความเร็วและปลายทาง
- **Sharable & Dedicated devices:** รองรับทั้งอุปกรณ์ที่ใช้ร่วมกันได้ (เช่น disk) และต้องจองเดี่ยว (เช่น printer)

**3 วิธีที่ I/O Software ทำงาน:**
1. **Programmed I/O:** CPU วนเช็กสถานะ (**Polling / Busy waiting**) จนกว่าอุปกรณ์จะพร้อม → ไม่คุ้มถ้า CPU มีงานอื่นต้องทำ
2. **Interrupt-driven I/O:** CPU สั่ง block process ที่รอ I/O แล้วไปรันงานอื่น เมื่ออุปกรณ์พร้อมจึงส่ง Interrupt มาปลุกให้รัน ISR
3. **I/O using DMA:** ให้ DMA controller ทำงานถ่ายโอนทั้งหมดแทน CPU

**ลำดับชั้นของ I/O Software (Layers):**
- **Device Drivers:** โค้ดเฉพาะเจาะจงสำหรับควบคุมอุปกรณ์รุ่นนั้นๆ (มักมาจากผู้ผลิต HW) และซ้อนเป็นชั้นได้ (เช่น USB driver อยู่ล่างสุดของอุปกรณ์ที่ต่อผ่าน USB)
- **Device-Independent I/O Software:** ทำงานส่วนกลางและสร้าง interface มาตรฐานให้ user-level software ผ่าน 5 หน้าที่หลัก:
  1. **Uniform Interfacing for Device Drivers:** กำหนดชุดฟังก์ชันมาตรฐานให้ driver และ map ชื่ออุปกรณ์ (เช่น `/dev/disk0`)
  2. **Buffering:** เพิ่มประสิทธิภาพ มีหลายรูปแบบ: *No buffer*, *User space*, *Kernel → copy to User space*, *Double buffering in kernel*, *Circular buffering* (ข้อควรระวัง: ถ้า buffer ซ้อนกันหลายรอบเกินไป ประสิทธิภาพจะตก)
  3. **Error Reporting**
  4. **Allocating and releasing dedicated devices**
  5. **Providing a device-independent block size**

```mermaid
flowchart TD
    L1["1. User-Level I/O Software (Libraries, Spooling)"] -->|"I/O Request"| L2["2. Device-Independent OS Software (Naming, Protection, Buffering, Block Size)"]
    L2 -->|"Uniform Driver Call"| L3["3. Device Drivers (Hardware-Specific Setup and Control)"]
    L3 -->|"Write Controller Registers"| L4["4. Interrupt Handlers (ISR Wakeup Driver on Completion)"]
    L4 <-->|"Interrupt Signal / Status"| L5["5. Hardware (Device Controller and Physical Device)"]
```
