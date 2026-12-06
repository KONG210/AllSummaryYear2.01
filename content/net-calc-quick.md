# สรุปเร็ว: Part คำนวณ Network (ITDS231)

> ⚡ **รวมสูตรคำนวณ 6 เรื่องจากสไลด์ทั้ง 3 ชุด** · ฝึกจับเวลาได้ที่ **[หน้าฝึกคำนวณ (#calc)](#calc)**

## 1. IPv4 Fragmentation
- `Max Data = floor((MTU − 20) / 8) × 8` (ห้ามปัดขึ้น!)
- `Total Length = Data + 20`
- `MF = 1` ทุกชิ้น ยกเว้นชิ้นสุดท้าย `MF = 0`
- `Offset = StartByte / 8` (ต้องเพิ่มขึ้นทีละ `Max Data / 8`)
- **ระวัง:** ถ้าโจทย์ให้ขนาด *Datagram* (รวม header) ต้องลบ `20` ก่อน

## 2. CIDR, Subnetting & VLSM
- `Total IPs = 2^(32 − Prefix)` · `Usable = 2^(32 − Prefix) − 2`
- `Block Size = 256 − MaskOctet`
- **VLSM:** เรียงจากเครื่อง **มากสุด → น้อยสุด** · หา $2^n \ge \text{Hosts} + 2$
- `/25`=128(126) · `/26`=64(62) · `/27`=32(30) · `/28`=16(14) · `/29`=8(6) · `/30`=4(2)

## 3. Internet Checksum (16-bit 1's Complement)
1. บวกเลขฐานสอง 16-bit เข้าด้วยกัน
2. ถ้ามีตัวทด (Carry) หลุดหลักที่ 17 → **เอามาบวกกลับที่บิตขวาสุด (Wraparound)**
3. **กลับบิตทั้งหมด** (`0 ↔ 1`) = Checksum
- **จุดอ่อน:** 2-bit error ที่หักล้างกันในคอลัมน์เดียวกัน (`0+1` → `1+0`) ตรวจไม่เจอ!

## 4. TCP RTT & TimeoutInterval
- `EstimatedRTT = 0.875 · EstimatedRTT + 0.125 · SampleRTT` ($\alpha = 0.125$)
- `DevRTT = 0.75 · DevRTT + 0.25 · |SampleRTT − EstimatedRTT_new|` ($\beta = 0.25$)
- `TimeoutInterval = EstimatedRTT_new + 4 · DevRTT_new`

## 5. TCP Throughput & BDP
- `Rate ≈ cwnd / RTT`
- `BDP = Bottleneck_BW × min_RTT`
- `Avg Throughput (Reno) = (3/4) · (W / RTT)` (bytes/sec)
- `Fairness (K flows, link R) = R / K`
- **Loss:** Timeout → `cwnd = 1 MSS` (ทั้ง Tahoe/Reno) · 3 Dup ACK → Reno เหลือ `ssthresh + 3`, Tahoe เหลือ `1 MSS`

## 6. 5G NSA/SA Combinations
- $C(6, 4) = \frac{6!}{4!\cdot 2!} = 15$ รูปแบบ · Option 2 = SA (`5GC + gNB`), Option 3 = NSA (`EPC + eNB + en-gNB`)
