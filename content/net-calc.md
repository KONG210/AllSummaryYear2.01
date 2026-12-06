# Part คำนวณ Network ครบทุกสูตรจากสไลด์ (ITDS231)

> 📌 รวมทุกโจทย์คำนวณจากสไลด์ทั้ง 3 ชุด (**Network Layer**, **Transport Layer**, และ **5G / NT nexConnect**) ไว้ในบทเดียว พร้อมสูตรลัด วิธีทำทีละขั้น และจุดหลอกในข้อสอบ · ใช้คู่กับ **[หน้าฝึกคำนวณ Interactive (#calc)](#calc)**

## ภาพรวมสูตรคำนวณทั้ง 6 เรื่อง

| # | เรื่อง | สไลด์ที่มา | สูตรหลักที่ต้องจำ |
|---|---|---|---|
| 1 | **IPv4 Fragmentation** (การแบ่งชิ้นแพ็กเก็ต) | Network Layer (pp. 19–21, 86–87) | `Max Data = floor((MTU − 20) / 8) × 8`, `Offset = StartByte / 8` |
| 2 | **CIDR, Subnetting & VLSM** (การแบ่งวง IP) | Network Layer (pp. 24–35) | `Total = 2^(32−p)`, `Usable = 2^(32−p) − 2`, `Block = 256 − MaskOctet` |
| 3 | **UDP/TCP Internet Checksum** (ตรวจความถูกต้อง 16-bit) | Transport Layer (pp. 33–35) | บวกเลขฐานสอง 16-bit + ทด Carry กลับมาบวก (wraparound) + กลับบิต (1's complement) |
| 4 | **TCP RTT & TimeoutInterval** (คำนวณเวลารอส่งซ้ำ) | Transport Layer (pp. 42–44) | `EstRTT = 0.875·Est + 0.125·Sample`, `DevRTT = 0.75·Dev + 0.25·|Sample−Est|`, `Timeout = Est + 4·Dev` |
| 5 | **TCP Throughput, BDP & Bottleneck** (อัตราการส่งข้อมูล) | Transport Layer (pp. 70–94) | `Rate ≈ cwnd / RTT`, `BDP = BW × min_RTT`, `Avg Throughput = (3/4)·(W / RTT)` |
| 6 | **5G NSA/SA Combinations** (จำนวนรูปแบบการเชื่อมต่อ) | 5G / NT nexConnect (p. 9) | `C(6, 4) = 6! / (4!·2!) = 15` รูปแบบ |

---

## 1. IPv4 Fragmentation (การแบ่งชิ้น Datagram)

### สูตรสำคัญ

```text
1) IP Header มาตรฐาน = 20 bytes (ถ้าโจทย์ไม่ระบุ Options)
2) Max Data ต่อ 1 fragment = floor((MTU − 20) / 8) × 8
   (ต้องหาร 8 ลงตัวเสมอ เพราะ Fragment Offset นับเป็นหน่วยละ 8 bytes!)
3) Total Length ของแต่ละชิ้น = Data ของชิ้นนั้น + 20
4) MF (More Fragments) Flag:
   - ทุกชิ้นก่อนหน้า: MF = 1 ("ยังมีชิ้นถัดไป")
   - ชิ้นสุดท้าย:      MF = 0 ("ชิ้นสุดท้ายแล้ว")
5) Fragment Offset = Byte เริ่มต้นของ Data ชิ้นนั้น / 8
6) จำนวน Fragment = ceil(Total Data / Max Data)
```

> ⚠️ **จุดหลอกยอดฮิต:**
> 1. อ่านโจทย์ให้ดีว่าตัวเลขที่ให้เป็น **"Data payload (เฉพาะข้อมูล)"** หรือ **"IP Datagram (รวม 20B header แล้ว)"** — เช่น Datagram ขนาด **4,000 bytes** แปลว่ามี Data จริง = `4000 − 20 = 3980 bytes` (แต่ในตัวอย่างสไลด์หน้า 20 ใช้ Data = 3980 bytes หรือ payload 4000 bytes ตามที่โจทย์กำหนด)
> 2. **ห้ามปัดขึ้น** ตอนหา Max Data! เช่น `MTU = 1000` → `1000 − 20 = 980` → `980 / 8 = 122.5` → ต้องปัดลงเป็น `122 × 8 = 976 bytes` (ถ้าปัดขึ้นเป็น `984` จะได้ `984 + 20 = 1004 > MTU 1000` ซึ่งส่งผ่านลิงก์ไม่ได้!)

### ตัวอย่างที่ 1 (จากสไลด์ Network Layer หน้า 20–21): Data = 4,000 bytes (หรือ Datagram 4,000B → Data 3,980B), MTU = 1,500 bytes

สมมติ **Data payload = 4,000 bytes**, **MTU = 1,500 bytes**:
- `Max Data = floor((1500 − 20) / 8) × 8 = floor(1480 / 8) × 8 = 185 × 8 = 1,480 bytes`

| Fragment | Data (bytes) | Header (bytes) | Total Length | ช่วง Byte ของ Data | MF Flag | Fragment Offset |
|---|---|---|---|---|---|---|
| **1** | 1,480 | 20 | 1,500 | 0 – 1,479 | **1** | `0 / 8` = **0** |
| **2** | 1,480 | 20 | 1,500 | 1,480 – 2,959 | **1** | `1480 / 8` = **185** |
| **3** | 1,040 | 20 | 1,060 | 2,960 – 3,999 | **0** | `2960 / 8` = **370** |

> 💡 **ทริคตรวจคำตอบ:** `Offset` ของแต่ละชิ้นจะเพิ่มขึ้นทีละ `Max Data / 8 = 1480 / 8 = 185` เสมอ (`0 → 185 → 370`) และผลรวม Data ของทุกชิ้น = `1480 + 1480 + 1040 = 4,000 bytes` ครบพอดี!

### ตัวอย่างที่ 2 (จากสไลด์ Network Layer หน้า 86–87): Data = 3,200 bytes, MTU = 1,000 bytes

- `Max Data = floor((1000 − 20) / 8) × 8 = floor(980 / 8) × 8 = 122 × 8 = 976 bytes`

| Fragment | Data (bytes) | Total Length | ช่วง Byte | MF Flag | Fragment Offset |
|---|---|---|---|---|---|
| **1** | 976 | 996 | 0 – 975 | **1** | `0 / 8` = **0** |
| **2** | 976 | 996 | 976 – 1,951 | **1** | `976 / 8` = **122** |
| **3** | 976 | 996 | 1,952 – 2,927 | **1** | `1952 / 8` = **244** |
| **4** | 272 | 292 | 2,928 – 3,199 | **0** | `2928 / 8` = **366** |

---

## 2. CIDR, Subnetting & VLSM (การแบ่งซับเน็ต)

### สูตรสำคัญ

```text
1) Host bits (n)   = 32 − Prefix
2) Total IPs      = 2^n
3) Usable Hosts   = 2^n − 2   (หัก Network Address กับ Broadcast Address)
4) Block Size     = 256 − ค่า Octet สุดท้ายของ Subnet Mask ที่ไม่ใช่ 0 หรือ 255
5) Network ID     = ตัวคูณของ Block Size ที่น้อยกว่าหรือเท่ากับ IP นั้นที่ใกล้ที่สุด
6) Broadcast ID   = Network ID + Block Size − 1
7) Usable Range   = (Network ID + 1) ถึง (Broadcast ID − 1)
8) Default Gateway = มักกำหนดเป็น IP แรก (Network ID + 1) หรือ IP สุดท้าย (Broadcast ID − 1)
```

### ตารางจำไว /24 ถึง /30

| Prefix | Subnet Mask | Block Size (Octet 4) | Total IPs ($2^n$) | Usable Hosts ($2^n - 2$) |
|---|---|---|---|---|
| **/24** | `255.255.255.0` | 256 (ทั้งวง) | 256 | **254** |
| **/25** | `255.255.255.128` | 128 | 128 | **126** |
| **/26** | `255.255.255.192` | 64 | 64 | **62** |
| **/27** | `255.255.255.224` | 32 | 32 | **30** |
| **/28** | `255.255.255.240` | 16 | 16 | **14** |
| **/29** | `255.255.255.248` | 8 | 8 | **6** |
| **/30** | `255.255.255.252` | 4 | 4 | **2** (ใช้ต่อ Router-to-Router) |

### ตัวอย่างที่ 1 (สไลด์หน้า 31–32): หา Subnet ที่รองรับ 50 Hosts จาก `172.16.0.0/24`
- ต้องการอย่างน้อย `50 hosts` → ต้องหา $2^n - 2 \ge 50$
- ลอง $n = 5$: $2^5 - 2 = 30$ (ไม่พอ)
- ลอง $n = 6$: $2^6 - 2 = 62 \ge 50$ (พอ!)
- ดังนั้น `Prefix = 32 − 6 = /26`, `Subnet Mask = 255.255.255.192`, `Block Size = 64`
- แบ่งได้ 4 วง: `.0–.63`, `.64–.127`, `.128–.191`, `.192–.255`

### ตัวอย่างที่ 2 (สไลด์หน้า 33): IP `10.10.15.110/28` อยู่วงไหน?
- `/28` → `n = 4` → `Block Size = 2^4 = 16` (Mask `255.255.255.240`)
- ไล่ตัวคูณของ 16: `0, 16, 32, 48, 64, 80, 96, 112...`
- เลขท้าย `110` ตกอยู่ในช่วง `96 – 111`
- **Network ID:** `10.10.15.96`
- **First Usable:** `10.10.15.97`
- **Last Usable:** `10.10.15.110`
- **Broadcast ID:** `10.10.15.111`

### ตัวอย่างที่ 3 (สไลด์หน้า 34–35): VLSM จาก `192.168.1.0/24`
**โจทย์:** ต้องการแบ่งให้ 4 กลุ่ม: **Sales 100 เครื่อง**, **IT 50 เครื่อง**, **HR 20 เครื่อง**, **Router-Link 2 เครื่อง**

> ⭐ **กฎเหล็ก VLSM:** **ต้องเรียงจากความต้องการมากสุด → น้อยสุดเสมอ!** เพื่อไม่ให้วงทับซ้อนและเหลือ IP ต่อเนื่อง

1. **Sales (100 hosts):** ต้องการ $2^n - 2 \ge 100$ → $n=7$ ($126$ hosts) → `/25` (Block 128)
   - Network: `192.168.1.0/25` | Usable: `.1 – .126` | Broadcast: `.127`
2. **IT (50 hosts):** ต่อจาก `.127` เริ่มที่ `.128` · ต้องการ $2^n - 2 \ge 50$ → $n=6$ ($62$ hosts) → `/26` (Block 64)
   - Network: `192.168.1.128/26` | Usable: `.129 – .190` | Broadcast: `.191`
3. **HR (20 hosts):** ต่อจาก `.191` เริ่มที่ `.192` · ต้องการ $2^n - 2 \ge 20$ → $n=5$ ($30$ hosts) → `/27` (Block 32)
   - Network: `192.168.1.192/27` | Usable: `.193 – .222` | Broadcast: `.223`
4. **Router-Link (2 hosts):** ต่อจาก `.223` เริ่มที่ `.224` · ต้องการ $2^n - 2 \ge 2$ → $n=2$ ($2$ hosts) → `/30` (Block 4)
   - Network: `192.168.1.224/30` | Usable: `.225 – .226` | Broadcast: `.227`
- **เหลือว่าง:** `192.168.1.228 – 192.168.1.255` (เหลือ 28 IPs)

> ⭐ **ฝึกทำโจทย์สุ่มแบบจับเวลาได้ที่ [หน้าฝึกคำนวณ Network (#calc)](#calc)**

---

## 3. UDP/TCP Internet Checksum (16-bit 1's Complement)

### วิธีคำนวณ (จากสไลด์ Transport Layer หน้า 33–35)

1. มองข้อมูลทั้งหมดเป็นชุดตัวเลข **16-bit integers**
2. นำทุกคำ 16-bit มา **บวกกันแบบฐานสอง**
3. **Wraparound Carry:** ถ้าบวกแล้วมีตัวทด (Carry) หลุดออกไปที่บิตที่ 17 ให้ **เอาตัวทด `1` นั้นมาบวกกลับที่บิตขวาสุด (LSB)**
4. **1's Complement:** กลับบิตทั้งหมด (`0 → 1`, `1 → 0`) ผลลัพธ์ที่ได้คือค่า **Checksum**
5. **ฝั่งผู้รับตรวจยังไง?** นำข้อมูลทั้งหมด + Checksum มาบวกกันอีกครั้ง (รวม wraparound carry):
   - ถ้าบิตเป็น `1111 1111 1111 1111` (ล้วน) → **ไม่มี Error ที่ตรวจเจอ**
   - ถ้ามีบิต `0` โผล่มาแม้แต่ตัวเดียว → **มี Error!**

### ตัวอย่าง (จากสไลด์ Transport Layer หน้า 34)

สมมติมีตัวเลข 16-bit สองตัว:
- ตัวที่ 1: `11100110 01100110`
- ตัวที่ 2: `11010101 01010101`

**ขั้นที่ 1: บวกกัน**
```text
    11100110 01100110
  + 11010101 01010101
  -------------------
  1 10111011 10111011   <-- มี Carry = 1 หลุดออกมาข้างหน้า!
```

**ขั้นที่ 2: Wraparound Carry (เอา `1` มาบวกท้าย)**
```text
    10111011 10111011
  +                 1
  -------------------
    10111011 10111100   (Sum)
```

**ขั้นที่ 3: 1's Complement (กลับบิตทุกตัว)**
```text
Sum:      10111011 10111100
Checksum: 01000100 01000011
```

> ⚠️ **จุดอ่อนของ Checksum (ออกสอบบ่อย!):** Checksum **ไม่การันตี 100%** ว่าข้อมูลไม่เพี้ยน! ถ้าเกิด **2-bit error ที่หักล้างกันพอดี** ในคอลัมน์เดียวกัน (เช่น คอลัมน์หนึ่งจาก `0+1` กลายเป็น `1+0` หรือสลับบิตในหลักเดียวกัน) ผลรวมจะยังเท่าเดิม ทำให้ Checksum ตรวจไม่เจอ!

---

## 4. TCP RTT & TimeoutInterval (การคำนวณเวลา Timeout)

### สูตรมาตรฐาน (จากสไลด์ Transport Layer หน้า 42–44)

TCP ไม่ใช้ `SampleRTT` ค่าเดียวมาตั้ง Timeout เพราะค่าแกว่งไปมา จึงใช้ **EWMA (Exponential Weighted Moving Average)** เพื่อปรับให้เรียบ:

```text
1) EstimatedRTT = (1 − α) · EstimatedRTT + α · SampleRTT       โดยค่ามาตรฐาน α = 0.125 (1/8)
2) DevRTT       = (1 − β) · DevRTT + β · |SampleRTT − EstimatedRTT|  โดยค่ามาตรฐาน β = 0.25 (1/4)
3) TimeoutInterval = EstimatedRTT + 4 · DevRTT
```

- `EstimatedRTT` = ค่าเฉลี่ยของ RTT (Round-Trip Time)
- `DevRTT` = ค่าความผันผวน/เบี่ยงเบนของ RTT (Safety margin ใช้ 4 เท่าของ `DevRTT`)

### ตัวอย่างการคำนวณทีละขั้น

สมมติค่าเริ่มต้น: `EstimatedRTT = 100 ms`, `DevRTT = 10 ms`, $\alpha = 0.125$, $\beta = 0.25$
ต่อมามีการวัดรอบใหม่ได้ `SampleRTT = 140 ms` จงหา `TimeoutInterval` ใหม่:

1. **หา `EstimatedRTT` ใหม่:**
   $$\text{EstimatedRTT}_{\text{new}} = (1 - 0.125)(100) + 0.125(140) = 87.5 + 17.5 = 105\text{ ms}$$
2. **หาส่วนต่าง:**
   $$|\text{SampleRTT} - \text{EstimatedRTT}_{\text{new}}| = |140 - 105| = 35\text{ ms}$$
3. **หา `DevRTT` ใหม่:**
   $$\text{DevRTT}_{\text{new}} = (1 - 0.25)(10) + 0.25(35) = 7.5 + 8.75 = 16.25\text{ ms}$$
4. **หา `TimeoutInterval`:**
   $$\text{TimeoutInterval} = 105 + 4(16.25) = 105 + 65 = \mathbf{170\text{ ms}}$$

> 💡 **จำง่ายๆ:** ใช้ $\text{EstimatedRTT}_{\text{new}}$ ที่เพิ่งคำนวณได้ไปใส่ในสูตร `DevRTT` ทันที และคูณ `DevRTT` ด้วย **4** เสมอ!

---

## 5. TCP Throughput, BDP & Congestion Control

### สูตรสำคัญ (จากสไลด์ Transport Layer หน้า 70–94)

```text
1) อัตราการส่งชั่วขณะ (Instantaneous Rate):
   Rate ≈ cwnd / RTT   (bytes/sec หรือ bits/sec ขึ้นกับหน่วยของ cwnd)

2) Bandwidth-Delay Product (BDP) = ปริมาณข้อมูลที่พอดีท่อ (In-flight bytes พอดีไม่ล้นไม่ขาด):
   BDP = Bottleneck Bandwidth (bps) × min_RTT (sec)

3) Average TCP Throughput (แบบ Sawtooth / Reno เมื่อขนาด Window สูงสุดก่อน loss คือ W):
   Average Throughput = (3/4) · (W / RTT)   bytes/sec
   (เหตุผล: ในช่วง Congestion Avoidance ค่า cwnd แกว่งเป็นฟันเลื่อยระหว่าง W/2 ถึง W เฉลี่ยจึงเป็น 0.75·W)

4) TCP Fairness (เมื่อมี K connections แชร์ลิงก์คอขวดความเร็ว R):
   แต่ละ connection จะได้ความเร็วเฉลี่ย ≈ R / K
```

### ตัวอย่างที่ 1: คำนวณ BDP และจำนวน MSS ในท่อ
**โจทย์:** ลิงก์คอขวดความเร็ว $R = 10\text{ Mbps}$ ($10 \times 10^6\text{ bps}$), $\text{min RTT} = 100\text{ ms}$ ($0.1\text{ s}$), ขนาด $\text{MSS} = 1,250\text{ bytes}$
- $\text{BDP} = 10 \times 10^6\text{ bps} \times 0.1\text{ s} = 10^6\text{ bits} = 125,000\text{ bytes}$
- จำนวน segment ที่ควรมีค้างในท่อ (`cwnd` ที่เหมาะสม) = $125,000 / 1,250 = \mathbf{100\text{ MSS}}$

### ตัวอย่างที่ 2: คำนวณ Average TCP Throughput
**โจทย์:** TCP connection หนึ่งส่งข้อมูลจน `cwnd` สูงสุดก่อนเกิด packet loss คือ $W = 64\text{ KB}$ ($64 \times 1,024 = 65,536\text{ bytes}$), ค่า $\text{RTT} = 100\text{ ms} = 0.1\text{ s}$ จงหา Average Throughput
- $\text{Avg Throughput} = \frac{3}{4} \times \frac{65,536\text{ bytes}}{0.1\text{ s}} = 0.75 \times 655,360 = \mathbf{491,520\text{ bytes/sec}}$ (หรือประมาณ $3.93\text{ Mbps}$)

### ตัวอย่างที่ 3: เปรียบเทียบ TCP Tahoe vs TCP Reno เมื่อเจอ Packet Loss
สมมติก่อนเกิด Loss ค่า `cwnd = 16 MSS`
- **ถ้าเจอ Triple Duplicate ACK (3 dup ACKs):**
  - **TCP Reno:** `ssthresh = 16 / 2 = 8 MSS`, `cwnd = ssthresh + 3 = 11 MSS` (Fast Recovery) แล้วค่อยลดเหลือ `8 MSS` ทำ Congestion Avoidance
  - **TCP Tahoe:** `ssthresh = 8 MSS`, **`cwnd = 1 MSS`** (เริ่ม Slow Start ใหม่)
- **ถ้าเจอ Timeout:**
  - **ทั้ง Tahoe และ Reno:** `ssthresh = 16 / 2 = 8 MSS`, **`cwnd = 1 MSS`** เหมือนกัน!

---

## 6. 5G NSA/SA Combinations (จากสไลด์ 5G / NT nexConnect หน้า 9)

ในสถาปัตยกรรม **5G NSA (Non-Standalone)** และ **SA (Standalone)** มีการนำองค์ประกอบของ Core Network (EPC vs 5GC) และ Base Station (eNB vs gNB) มาจับคู่ใช้งาน ซึ่งในสไลด์แสดงการคำนวณจำนวนรูปแบบการเลือก 4 จาก 6 แบบ:

$$C(6, 4) = \binom{6}{4} = \frac{6!}{4!\,(6-4)!} = \frac{6 \times 5}{2 \times 1} = \mathbf{15}$$

- **จุดที่ต้องจำ:**
  - **Option 2 (SA - Standalone):** 5GC + gNB (5G Core + 5G Radio ครบวงจร)
  - **Option 3 (NSA - Non-Standalone ยุคแรก):** EPC (4G Core) + eNB (Master) + en-gNB (Secondary)
  - **3GPP Rel-15** เน้น Option 3 (NSA) และ Option 2 (SA) เป็นหลัก

---

## เช็กลิสต์ก่อนเข้าห้องสอบ (Part คำนวณ)

1. **Fragmentation:** ลบ `20` ก่อน → หาร `8` ปัดลง → คูณ `8` ได้ `Max Data` → ตรวจ `Offset` ว่าเพิ่มทีละ `Max Data / 8` และชิ้นสุดท้าย `MF = 0`
2. **VLSM:** เรียงจากเครื่อง **มาก → น้อย** เสมอ · อย่าลืม `+2` (Network + Broadcast) ก่อนเลือก $2^n$
3. **Checksum:** อย่าลืม **Wraparound Carry** (เอาตัวทดซ้ายสุดมาบวกขวาสุด) แล้วค่อยกลับบิต!
4. **TCP RTT:** ใช้ $\text{EstimatedRTT}_{\text{new}}$ (ไม่ใช่ตัวเก่า) ไปคำนวณ $\text{DevRTT}_{\text{new}}$ และ `Timeout = Est + 4*Dev`
5. **TCP Throughput:** เช็กหน่วย `bits` vs `bytes` ($1\text{ byte} = 8\text{ bits}$) และ `ms` vs `s` ($1\text{ s} = 1,000\text{ ms}$) ก่อนแทนสูตร $\frac{3}{4}\frac{W}{\text{RTT}}$
