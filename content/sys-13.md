# Lab 13 · Linux System Admin

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-13-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [ลากจับคู่คำสั่ง](#match:sys-cmds) · [สรุปย่อก่อนสอบ](#sys-13-quick)

> 📌 ITDS212 Computer System Lab #13 · รศ.ดร.สุดสงวน งามสุริยโรจน์ & ดร.วรรณรัช สันติอมรทัต
> ⚠️ ไฟล์ Lab #13 มีเฉพาะรายการงาน (รายละเอียดตามสไลด์เลคเชอร์ เช่น cron job สไลด์ #39 ไม่ได้แนบมา) ส่วนความรู้ด้านล่างเป็นคำสั่งและหลักการ Linux System Admin มาตรฐาน (อ่านเพิ่มเรื่อง Env & Monitoring ใน [Lab 9](#sys-9))

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** `init` (**systemd**) มี **PID = 1** เสมอ · ปิด/รีบูตเครื่องด้วย `shutdown -h now` / `-r now` / `-c` (recovery mode กด Shift/Esc เข้า GRUB) · จัดการ user ด้วย `adduser`/`useradd`/`usermod -aG`/`deluser` โดยเก็บข้อมูลใน **`/etc/passwd`**, hash รหัสใน **`/etc/shadow`** (root เท่านั้น) และกลุ่มใน **`/etc/group`** · ตั้งเวลาอัตโนมัติด้วย **`crontab -e`** (`นาที ชม. วัน เดือน วันสัปดาห์`) · ตรวจ log ใน **`wtmp`** (`last`), **`syslog`**, **`auth.log`** (sudo/ssh)

## 1. งานที่ต้องทำ (ตามสไลด์ Lab #13)
**Objectives:** จัดการ Linux Server · จัดการ users · system monitoring · cron jobs

1. ตรวจสอบ **PID ของ process `"init"`**
2. ทดสอบการ **shutdown server** หลายรูปแบบ และแสดงผล
3. ทดสอบการ boot ด้วย **safe หรือ recovery mode**
4. รันเป็น **`root`** แล้ว shutdown เครื่อง
5. ทำตามขั้นตอน **user management**
6. รัน **cron job** ตามสไลด์เลคเชอร์ #39
7. แสดงเนื้อหาไฟล์ **`.profile` และ `.bashrc`** พร้อมระบุ **environment variables** ที่พบ
8. แสดงตัวอย่าง log บนเครื่อง: **`wtmp`, `syslog` และ `auth.log`** และอธิบาย 1 บรรทัดของแต่ละ log

ส่งเป็น 1 ไฟล์ PDF ชื่อ `6887xxx_lab13.pdf`

---

## 2. `init` Process, Shutdown & Recovery Mode

### 🔹 ตรวจสอบ PID ของ `init` (`systemd`)
```bash
ps -ef | head          # init/systemd คือ PID 1 เสมอ
pidof systemd
ps -p 1 -o pid,comm
```
> 📌 **`init` (ปัจจุบันคือ `systemd`)** เป็น process แรกที่ Linux kernel สร้างขึ้นเมื่อ boot มี **`PID = 1`** เสมอ และเป็นแม่ของทุก user-space process

### 🔹 Shutdown, Reboot และ Boot Recovery Mode
```bash
sudo shutdown -h now        # ปิดเครื่องทันที (halt / poweroff)
sudo shutdown -h +10        # ตั้งเวลาปิดในอีก 10 นาที
sudo shutdown -r now        # รีบูตทันที
sudo shutdown -c            # ยกเลิกคำสั่ง shutdown ที่ตั้งเวลาไว้
sudo poweroff ; sudo reboot ; sudo halt
sudo su -                   # สลับเป็น root user แล้วสั่ง shutdown
```
- **Recovery Mode:** กด **Shift** หรือ **Esc** ค้างตอนเริ่ม boot เพื่อเข้าเมนู **GRUB** → *Advanced options* → *recovery mode* (ได้ root shell, ตรวจ disk `fsck` ฯลฯ)

---

## 3. User & Group Management

```bash
sudo adduser alice              # สร้าง user (ถามข้อมูลแบบ interactive + สร้าง home)
sudo useradd -m -s /bin/bash bob
sudo passwd bob                 # ตั้ง/เปลี่ยนรหัสผ่าน
sudo usermod -aG sudo alice     # เพิ่ม alice เข้ากลุ่ม sudo (-a สำคัญมาก ไม่งั้นทับกลุ่มเดิม!)
sudo groupadd devs ; sudo usermod -aG devs bob
id alice ; groups alice         # ตรวจ UID, GID และกลุ่มทั้งหมดของ user
sudo deluser bob ; sudo userdel -r bob   # -r ลบ home directory ด้วย
```

| ไฟล์ระบบ | เก็บอะไร |
|---|---|
| **`/etc/passwd`** | ข้อมูลพื้นฐาน user (ชื่อ, UID, GID, home directory, login shell) — ทุกคนอ่านได้ |
| **`/etc/shadow`** | **รหัสผ่านที่ hash แล้ว** และนโยบายอายุรหัสผ่าน — **อ่านได้เฉพาะ `root`** |
| **`/etc/group`** | รายชื่อกลุ่มและสมาชิกในแต่ละกลุ่ม |

---

## 4. Cron Jobs & Startup Files (`.profile` / `.bashrc`)

### 🔹 ตั้งเวลาทำงานอัตโนมัติด้วย `cron`
```bash
crontab -e          # แก้ไขตาราง cron ของ user ปัจจุบัน
crontab -l          # แสดงรายการ cron jobs ทั้งหมด
```
```text
# ┌ minute (0-59)  ┌ hour (0-23)  ┌ day of month (1-31)  ┌ month (1-12)  ┌ day of week (0-7, 0/7 = Sun)
# │                │              │                      │               │
  */5              *              *                      *               *    /home/user/backup.sh
  0                2              *                      *               1    date >> /tmp/mon2am.log
```
- `*/5 * * * *` = รันทุก 5 นาที · `0 2 * * 1` = รันตี 2:00 ทุกวันจันทร์

### 🔹 `.profile` vs `.bashrc`
```bash
cat ~/.profile ; cat ~/.bashrc
echo $PATH ; env
```

| ไฟล์ | ถูกอ่านเมื่อ | Environment Variables / ค่าที่มักพบ |
|---|---|---|
| **`~/.profile`** | **Login shell** (เช่น login ผ่าน console/SSH) | กำหนด/เพิ่ม **`PATH`** (`$HOME/bin`, `$HOME/.local/bin`), เรียกใช้งาน `.bashrc` |
| **`~/.bashrc`** | **Interactive non-login shell** (เปิดหน้าต่าง terminal ใหม่) | **`HISTSIZE`**, **`HISTFILESIZE`**, **`HISTCONTROL`**, **`PS1`** (รูปแบบ prompt), aliases (`ll`, `ls --color`) |

---

## 5. System Monitoring & Linux Logs

### 🔹 คำสั่ง Monitoring พื้นฐาน *(ดูรายละเอียด `top`/`htop`/`ps`/`pgrep`/`kill` เพิ่มที่ [Lab 9](#sys-9))*
```bash
top ; htop          # CPU/memory แบบ real-time
ps aux              # process ทั้งหมดของทุก user
free -h             # การใช้ RAM และ swap
df -h               # พื้นที่ว่างของแต่ละ filesystem
du -sh <dir>        # ขนาดรวมของ directory
uptime ; who ; w ; last
```

### 🔹 3 ไฟล์ Log สำคัญบน Linux (`/var/log/`)
| Log | Path | คำสั่งดู | เก็บข้อมูลอะไร |
|---|---|---|---|
| **`wtmp`** | `/var/log/wtmp` *(binary)* | **`last`** | ประวัติการ **login / logout / reboot / shutdown** |
| **`syslog`** | `/var/log/syslog` | `tail`, `less` | Log การทำงานระบบทั่วไป (services, daemon, kernel) |
| **`auth.log`** | `/var/log/auth.log` | `sudo tail` | **การยืนยันตัวตน (Authentication):** login, **`sudo`**, **`ssh`** |

```bash
last | head
sudo tail -n 20 /var/log/syslog
sudo grep sudo /var/log/auth.log | tail
```
**ตัวอย่างการอ่าน 1 บรรทัดของ `auth.log`:**
`... sudo: alice : TTY=pts/0 ; PWD=/home/alice ; USER=root ; COMMAND=/usr/bin/apt update`
→ หมายถึง user `alice` จาก terminal `pts/0` ใช้คำสั่ง `sudo` รัน `/usr/bin/apt update` ในสิทธิ์ `root`
