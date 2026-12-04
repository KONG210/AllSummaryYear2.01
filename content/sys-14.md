# Lab 14 · Windows System Admin

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-14-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [ลากจับคู่ FAT/NTFS/Registry](#match:sys-win) · [สรุปย่อก่อนสอบ](#sys-14-quick)

> 📌 ITDS212 Computer System Lab #14 · รศ.ดร.สุดสงวน งามสุริยโรจน์ & ดร.วรรณรัช สันติอมรทัต · November 12, 2026

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** Windows ใช้สถาปัตยกรรมแบบ **Layered (User mode / Kernel mode + HAL)**, บูตด้วย Boot Manager (`F8`) / Boot Menu (`F12` ช่วง POST), ระบบไฟล์หลักคือ **FAT16/FAT32/exFAT** (ตาราง cluster ต่อเป็นลูกโซ่) และ **NTFS** (หัวใจคือ **MFT** มี MFT Mirror + Log file กู้คืน และเก็บไฟล์ ≤ **1500 bytes** ไว้ใน MFT ได้เลย), ตั้งค่าระบบระดับล่างใน **Windows Registry** (5 subtrees: `HKEY_...`), และจัดการผู้ใช้/สิทธิ์ไฟล์ (**6 standard permissions**) กับโปรเซสผ่าน **Task Manager**

---

## 1. Windows Evolution & Boot Manager

### 🔹 วิวัฒนาการของ Windows (Windows Evolution)
| เวอร์ชัน | ช่วงเวลา | เวอร์ชัน | ช่วงเวลา |
|---|---|---|---|
| Windows 1.0 / 2.0 / 3.0 | Nov 1985 / Dec 1987 / May 1990 | Windows 7 | July 2009 |
| Windows 95 / 98 / ME | Aug 1995 / June 1998 / Sep 2000 | Windows 8.0 / 8.1 | Oct 2012 / Oct 2013 |
| Windows XP | Oct 2001 | Windows 10 | July 2015 |
| Windows Vista | Nov 2006 | Windows 11 | October 2021 |

### 🔹 Windows Boot Manager & Boot Menu
- **Boot loader (Boot manager):** โปรแกรมขนาดเล็กที่โหลดระบบปฏิบัติการ (OS) เข้าสู่ **memory**
- **`F8` key:** กดทันทีตอนเครื่องเริ่มเปิด เพื่อเข้า **Windows Boot Manager** (ในเครื่องส่วนใหญ่)
- **`F12` key:** กดระหว่างขั้นตอน **POST (Power On Self Test)** เพื่อเปิด **F12 Boot Menu** เลือกอุปกรณ์ที่จะใช้บูต OS (เช่น Removable Devices, Hard Drive, CD-ROM Drive, Network boot)

---

## 2. Windows NT Architecture & Components

### 🔹 Windows NT Architecture
- ออกแบบเป็น **Layered design** แบ่งเป็น 2 โหมดหลัก: **User mode** และ **Kernel mode**
- เป็นระบบปฏิบัติการแบบ **preemptive, reentrant multitasking OS** ที่รองรับทั้ง uniprocessor และ multiprocessor

```mermaid
flowchart TB
    subgraph UM["User Mode"]
        Apps["Applications (Win32, POSIX, OS/2)"]
        Sub["Environment & Integral Subsystems (CSRSS, Wininit/Winlogon, SCM, SvcHost)"]
        NTDLL["NTDLL.DLL (Run-time library)"]
        Apps --> Sub --> NTDLL
    end
    subgraph KM["Kernel Mode"]
        SSD["System Service Dispatcher (Trap interface / LPC)"]
        Exec["Executive Services (I/O Mgr, VMM, Process Mgr, Object Mgr, Config Mgr/Registry, Security, Win32 GUI/GDI)"]
        Drv["Kernel Mode Drivers & Microkernel"]
        HAL["Hardware Abstraction Layer (HAL)"]
        SSD --> Exec --> Drv --> HAL
    end
    HW["Hardware (CPU, Memory, Devices)"]
    NTDLL --> SSD
    HAL --> HW
```

### 🔹 Windows GUI Components (ส่วนประกอบของหน้าต่าง)
- **แถบบน:** Application icon, Title bar, Minimize button, Maximize button, Close button
- **พื้นที่ทำงานและแถบเลื่อน:** Menu bar, Client area, Vertical scroll bar, Horizontal scroll bar, Sizing border

---

## 3. Windows File Systems (FAT16, FAT32, NTFS, exFAT)

### 🔹 ระดับตรรกะและการมองเห็นของผู้ใช้ (User's View)
- **Volumes:** กลุ่มของ directories และ files (บน Windows แสดงแยกตามไดรฟ์ เช่น `Local Disk (C:)`, `CD Drive (D:)` ต่างจาก Linux ที่เริ่มจาก `/` เดียว)
- **Directories:** โครงสร้างลำดับชั้น (hierarchical collection) ของ directories และ files
- **Files:** กลุ่มของข้อมูลที่เกี่ยวข้องกันเชิงตรรกะ (logical grouping of related data)
- Windows รองรับระบบไฟล์หลัก 3 ตัว: **NTFS**, **FAT32**, **FAT16** · โดย **FAT (File Allocation Table)** พัฒนาโดย Microsoft ในปี **1977** (ตระกูล FAT ได้แก่ `FAT12`, `FAT16`, `FAT32`, `exFAT`)

### 🔹 เปรียบเทียบ FAT32 vs. NTFS vs. exFAT (ตารางจากสไลด์ 12)

| คุณสมบัติ | **FAT32** | **NTFS** | **exFAT** |
|---|---|---|---|
| **Compatibility** | ทุก Windows, macOS, Linux, PS3 & PS4, Android, iPhone ฯลฯ | ทุก Windows, Mac OS X (**read-only**), Linux | ทุก Windows, PS4 & PS5 |
| **Max Volume Size** | **32 GB** | **16 TB** | **128 PB** (แนะนำ 512 TB) |
| **Max File Size** | **4 GB** | **16 TB** | **128 PB** (ทางทฤษฎี $16\text{ EB} - 1\text{ byte}$) |
| **Cluster Size** | 4 KB – 32 KB | **4 KB** | **32 MB** |
| **Fault Tolerance** | No | **Auto repair** | Yes (ถ้าเปิด TFAT) |
| **Conversion** | Possible | Not Allowed | Not available |
| **Compression** | No | **Yes** | No |
| **Performance** | ดีบน volume เล็ก / ช้าบน volume ใหญ่ | ช้าบน volume เล็ก / **ดีบน volume ใหญ่** | **High** |

### 🔹 โครงสร้าง FAT16
- ใช้เลข **16-bit** ระบุแต่ละ allocation unit (**cluster**) → รวมทั้งหมด **$2^{16} = 65,536$ clusters**
- โครงสร้าง: `Boot sector` → `FAT` (ตาราง linked list ชี้ cluster ถัดไปจนเจอ **`EOF` / `FFFF`**, ค่า `0000` = ว่าง) → `Root directory` (เก็บชื่อไฟล์, ขนาด, และ **starting cluster**) → `Clusters`

---

## 4. โครงสร้าง NTFS (New Technology File System)

จากสไลด์ 17–24 ระบบไฟล์ NTFS แบ่งพื้นที่บนพาร์ทิชันออกเป็น 4 ส่วนหลัก:

```text
[ Partition Boot Sector (PBS) ] → [ Master File Table (MFT) ] → [ System Files ] → [ File Area ]
```

| ส่วนประกอบ | รายละเอียดสำคัญจากสไลด์ |
|---|---|
| **1. Partition Boot Sector (PBS)** | โปรแกรม Format กัน **16 sectors แรก** ไว้สำหรับ boot sector และ bootstrap code (เริ่มที่ `0x00` Jump Instruction, `0x03` OEM ID, `0x0B` BPB, `0x24` Extended BPB, `0x54` Bootstrap Code, `0x01FE` End of Sector Marker) · มีสำเนาเก็บไว้ที่ **logical center ของ disk** |
| **2. Master File Table (MFT)** | หัวใจของ NTFS — เก็บ record (MFT Entry + Attributes) ของ **ทุกไฟล์และ directory** บนไดรฟ์ · กัน **16 records แรก** สำหรับข้อมูลพิเศษ:<br>• **Record 1 (ตัวแรก):** อธิบายตัว MFT เอง<br>• **Record 2:** **MFT Mirror** (สำเนาของ record แรก ใช้กู้คืนทันทีหาก record แรกเสีย เพื่อกัน data loss)<br>• **Record 3:** **Log file** ใช้สำหรับ **file recovery** |
| **ไฟล์เล็ก vs ไฟล์ใหญ่ใน MFT** | • ไฟล์/directory ขนาด **≤ 1500 bytes** เก็บข้อมูลทั้งหมด **ลงใน MFT record ได้เลย** (ไม่ต้องจอง cluster ข้างนอก)<br>• ไฟล์ใหญ่กว่านั้นชี้ไปยัง **Extents** ใน File Area และใช้ **Bitmap** (`0`/`1`) ติดตามสถานะแต่ละ cluster |
| **3. System Files (Metadata)** | ไฟล์ระบบที่ซ่อนอยู่บนไดรฟ์ NTFS (ถูกเขียนตอนสั่ง Format) ใช้บริหารระบบไฟล์และ metadata |

> 📌 เครื่องมือดู/จัดการพาร์ทิชันบน Windows: **Disk Management** แสดง Layout (`Simple`), Type (`Basic`), File System (`NTFS`), Status (`EFI System Partition`, `Boot, Crash Dump, Basic Data Partition`, `Recovery Partition`)

---

## 5. Windows Registry

### 🔹 Registry คืออะไร?
- **Hierarchical database** ที่เก็บ **low-level settings** ของ Windows OS และแอปพลิเคชันต่างๆ
- ถูกใช้งานโดย Kernel, Device drivers, Services, Security Accounts Manager (SAM), User interfaces และ performance profiling counters
- เมื่อติดตั้งโปรแกรมใหม่ จะเพิ่ม **subkey** เก็บตำแหน่งไฟล์ เวอร์ชัน และวิธีเปิดโปรแกรมไว้ใน Registry
- เปิดดู/แก้ไขด้วยโปรแกรม **`Registry Editor`** (ค้นหาได้จาก command prompt / Start) โดยข้อมูลข้างในจัดเรียงเป็น **Subtrees → Keys → Subkeys** (เก็บค่า Name, Type เช่น `REG_SZ`, `REG_DWORD`, `REG_MULTI_SZ`, และ Data)

### 🔹 5 Root Subtrees หลักของ Windows Registry (ต้องจำชื่อ!)
1. **`HKEY_CLASSES_ROOT`**
2. **`HKEY_CURRENT_USER`**
3. **`HKEY_LOCAL_MACHINE`**
4. **`HKEY_USERS`**
5. **`HKEY_CURRENT_CONFIG`**

---

## 6. Windows User, Permissions & Process Management

### 🔹 การสร้าง User Account (Local Account)
`Start` → `Settings` → `Accounts` → `Family & other users` → `Add someone else to this PC` (เพิ่มบัญชี Local account เช่น `test`)

### 🔹 6 Standard Permission Types สำหรับไฟล์และโฟลเดอร์
1. **Full Control** *(ทำได้ทุกอย่าง: ดูชื่อ/เข้า subfolder, อ่าน, เพิ่ม/แก้ไข/ลบ, **เปลี่ยน permissions**, และ **take ownership**)*
2. **Modify**
3. **Read & Execute**
4. **List Folder Contents**
5. **Read**
6. **Write**

**วิธีตั้งค่า Permissions ให้ user:**
คลิกขวาที่โฟลเดอร์/ไฟล์ → `Properties` → แท็บ **`Security`** → `Edit...` → `Add...` → พิมพ์ชื่อ user (เช่น `test`) แล้ว `OK` → เลือก user แล้วติ๊ก **Allow / Deny** → `Apply` → `OK`

### 🔹 Windows Process Management (Task Manager)
1. กดปุ่ม **Start** → เปิด **Task Manager**
2. คลิกขวาที่ **หัวคอลัมน์** เพื่อเลือกแสดงคอลัมน์เพิ่ม เช่น `Type`, `PID`, `Process name`, `Command line`, `CPU`, `Memory`, `Disk`, `Network`, `GPU`
3. **Kill process:** คลิกขวาที่โปรเซส/โปรแกรมที่ต้องการ แล้วเลือก **`End Task`**
