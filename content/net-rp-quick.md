# Routing Protocols + OpenFlow · ก่อนเข้าห้อง

> 🧲 **ฝึกแบบข้อสอบจริง (ลากข้อความไปวาง):** [protocol ไหน?](#match:net-rp) · [คำศัพท์ ↔ ความหมาย](#match:net-rp-terms) · [OpenFlow อุปกรณ์/message](#match:net-rp-of) · [เรียงลำดับ SDN link ล่ม](#match:net-rp-seq) · [เรียงลำดับ OSPF](#match:net-rp-ospf)

> 🎯 [แบบฝึกหัด](#net-rp-quiz) · [ข้อสอบจำลอง](#exam:net-rp) · [อ่านฉบับเต็ม](#net-rp)

| | ประเภท | IGP/EGP | อัลกอริทึม | Metric | ส่งผ่าน | จุดเด่น |
|---|---|---|---|---|---|---|
| **OSPF** | Link-State | IGP | **Dijkstra (SPF)** | **cost = ref BW / BW** | IP โดยตรง | Hello → LSA → SPF → **Area 0** |
| **RIP** | Distance-Vector | IGP | Bellman-Ford | **hop ≤ 15** (16 = ∞) | UDP 520 | ทั้งตาราง **ทุก 30 วิ**, split horizon, hold-down |
| **EIGRP** | Advanced DV / Hybrid | IGP | **DUAL** | BW + delay (K-values) | IP โดยตรง | **successor + feasible successor**, unequal-cost LB, Cisco → RFC 7868 |
| **BGP** | **Path-Vector** | **EGP** | policy | attributes | **TCP 179** | AS, **AS-PATH กัน loop**, eBGP/iBGP, OPEN/UPDATE/KEEPALIVE/NOTIFICATION |
| **SNMP** | Management | — | — | — | **UDP 161 / 162** | Manager–Agent, MIB/OID, Get/GetNext/GetBulk/Set, **Trap**, v3 = auth + encrypt |

**OSPF:** converge เร็ว · ไม่ loop · scale ด้วย Area · กิน CPU/RAM · ตั้งค่ายาก (DR/BDR)
**RIP:** ง่าย เบา · 15 hops · ไม่ดู BW · converge ช้า · เปลือง BW
**EIGRP:** เร็วสุด · ประหยัด BW · vendor lock-in · metric ซับซ้อน
**BGP:** scale ทั้งโลก · คุม policy · converge ช้า · ซับซ้อน · ไม่เหมาะ LAN
**SNMP:** universal · เบา · v1/v2c ไม่เข้ารหัส · Trap อาจหาย (ใช้ Inform)

## ⭐ OpenFlow
- **Flow entry = Match + Action + Priority + Counters**
- **Action:** forward(port) · drop · modify · **send to controller**
- **Match ได้ 3 layer:** Link (in-port, MAC, EthType, VLAN) · Network (IP src/dst, proto, ToS) · Transport (TCP/UDP src/dst port)
- **ตัวอย่าง:** TCP dport 22 → **drop** (บล็อก SSH) · IP src X → drop · Dst MAC → port
- **Router** = longest dest IP prefix → forward · **Switch** = dest MAC → forward/flood · **Firewall** = IP+port → permit/deny · **NAT** = IP+port → rewrite
- **controller → switch:** features, configure, **modify-state** (เพิ่ม/ลบ/แก้ flow), **packet-out**
- **switch → controller:** **packet-in**, flow-removed, **port status**
- ใช้ **TCP** · southbound = OpenFlow · northbound = REST/intent

```text
packet ไม่ match → packet-in → controller คำนวณ → modify-state ติดตั้งกฎ (+ packet-out) → packet ถัดไป match ใน switch เลย
link ล่ม → port status → อัปเดต link → Dijkstra app → flow-table-computation → OpenFlow ติดตั้งตารางใหม่
```

| สับสนบ่อย | |
|---|---|
| eBGP / iBGP | ต่าง AS / ใน AS เดียวกัน |
| 161 / 162 | poll / trap |
| packet-in / packet-out | switch→controller / controller→switch |
| north / south | controller↔app / controller↔switch |
