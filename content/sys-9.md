# Lab 9 · Environment Variables & Process Monitoring

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-9-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [ลากจับคู่คำสั่ง](#match:sys-cmds) · [สรุปย่อก่อนสอบ](#sys-9-quick)

> 📌 ITDS212 Computer System Lab #9 · รศ.ดร.สุดสงวน งามสุริยโรจน์ & ดร.วรรณรัช สันติอมรทัต · September 22, 2026

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** ส่วนแรกคือ **Observability** — เฝ้าดู CPU, Memory, I/O และ process ด้วย `top`/`htop` (เรียงด้วย `Shift+M` / `Shift+S` / `Shift+P`), `ps -ux` / `ps -aux`, `pgrep -u/-c` และ `kill` · ส่วนที่สองคือ **Environment Variables** — ตัวแปรสภาพแวดล้อมที่กำหนดเมื่อ login มี 2 scope (**Global** สืบทอดให้ child shell ผ่าน `export` vs **Local** เฉพาะ shell นี้), แสดงค่าด้วย `echo $VAR` (ต้องมี `$`) หรือ `printenv VAR` (ไม่มี `$`), และตั้งถาวรทั้งระบบได้ที่ `/etc/environment`

---

## 1. Observability & การติดตามการใช้ CPU/Process

### 🔹 Observability คืออะไร?
- คือการ **สังเกตการณ์สิ่งที่เกิดขึ้นทั่วทั้งระบบปฏิบัติการ** ตั้งแต่ระดับ **Kernel** ลงไปจนถึง **User-interacting programs**
- สิ่งที่สามารถ monitor ได้: **CPU usage**, **Memory usage**, **I/O traffic** ฯลฯ (ตามแผนผัง *Linux Performance Observability Tools* เช่น `strace`, `ss`, `top`, `ps`, `vmstat`, `free`, `iostat`, `tcpdump`, `netstat`, `ip`)

### 🔹 การติดตาม CPU Usage
- CPU คือหัวใจการประมวลผลของระบบ ("system's powerhouse")
- ⚠️ **เกณฑ์เฝ้าระวัง:** หากระบบใช้ **CPU ต่อเนื่องเกิน 80% ตลอดเวลา** อาจแปลว่า:
  1. CPU ไม่เพียงพอต่อการรัน OS และซอฟต์แวร์ทั้งหมด
  2. อาจเกิด **Security incident** หรือ **ความผิดพลาดของซอฟต์แวร์ที่กำลังรัน (running software error)**

---

## 2. คำสั่งดูและควบคุม Process (`top`, `htop`, `ps`, `pgrep`, `kill`)

### 🔹 `top` และ `htop` (Real-time Process Viewer)
| คำสั่ง | ลักษณะเด่น | คีย์ลัดสำหรับเรียงลำดับ (ใช้เหมือนกันทั้งคู่) |
|---|---|---|
| **`top`** | ดู process ที่ใช้ทรัพยากรสูงสุดแบบ **real-time** · ผู้ใช้ทุกคนรันได้ | **`Shift+P`** = เรียงตาม **CPU usage** (**ค่าเริ่มต้น / default**)<br>**`Shift+M`** = เรียงตาม **Memory usage**<br>**`Shift+S`** = เรียงตาม **Time** (`TIME+`) |
| **`htop`** | แสดงข้อมูลเหมือน `top` แต่ **มีสี (color-coded)** และแถบกราฟด้านบน อ่านง่ายกว่า | |

### 🔹 `ps` (Process Status) และ `pgrep`
```bash
ps -ux                  # ดู process ทั้งหมดที่เป็นของ account ตัวเอง
ps -aux                 # ดู running process ทั้งหมดของ "ทุก user" ในระบบ
pgrep -u korakoch       # แสดงเฉพาะ PID ของ process ที่รันโดย user "korakoch"
pgrep -u root           # แสดงเฉพาะ PID ของ process ที่รันโดย root
pgrep -c -u korakoch    # นับจำนวน (count) process ที่รันโดย user "korakoch"
```

| คำสั่ง / Option | หน้าที่ |
|---|---|
| `ps -ux` | แสดง process ที่ **account ของเรา** เป็นเจ้าของ (`USER`, `PID`, `%CPU`, `%MEM`, `VSZ`, `RSS`, `TTY`, `STAT`, `START`, `TIME`, `COMMAND`) |
| `ps -aux` | แสดง **ทุก process ของทุก user** ในระบบ |
| `pgrep` | พิมพ์ **PID** ของ process ที่ตรงกับเงื่อนไข |
| `pgrep -u <user>` | กรอง process ตามชื่อ **user** |
| `pgrep -c` | **นับจำนวน (count)** process ที่ตรงเงื่อนไข |

### 🔹 ควบคุมและปิด Process ด้วย `kill`
เมื่อ process เริ่มทำงานแล้ว สามารถ **stopped, restarted, killed, และ prioritized** ได้

```bash
# ขั้นที่ 1: หา PID ของโปรแกรมที่ต้องการ (เช่น emacs)
ps -uax | grep emacs    # หรือใช้ pgrep emacs → ได้ PID เช่น 8374

# ขั้นที่ 2: ส่งสัญญาณปิด process
kill 8374               # default signal คือ TERM (SIGTERM)
kill -9 8374            # บังคับฆ่าทันที (SIGKILL / -KILL)
kill -l                 # ดูรายชื่อ signal ทั้งหมด (HUP, INT, KILL, STOP, CONT, 0)
```

> 📌 รูปแบบคำสั่ง: `kill [option] [PID]` — ค่าเริ่มต้นเมื่อไม่ใส่ option คือส่งสัญญาณ **`TERM`**

---

## 3. Environment and Variables

### 🔹 ความหมายและตัวอย่างพื้นฐาน
- **Environment:** สภาพแวดล้อมการใช้งานของ user ซึ่งถูกกำหนดโดยค่าของตัวแปรต่างๆ
- **Environment Variable:** ตัวแปรที่เก็บข้อมูลของสิ่งแวดล้อมที่เกิดขึ้น **เมื่อ user login เข้าใช้ระบบ** (เช่น `$HOME`, `$SHELL`, `$PATH`)
- ใช้เครื่องหมาย **`$`** นำหน้าชื่อตัวแปรเมื่อต้องการ **อ่านค่า** (เหมือนตัวแปรในภาษาโปรแกรม เช่น `int x = 10;`)

```bash
echo $HOME      # /home/sudsanguan
echo $SHELL     # /bin/bash
echo $PATH      # /usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:...
```

> ⚠️ **ระวังข้อสอบหลอก (`echo` มี vs ไม่มี `$`):**
> - `echo LOGNAME` → พิมพ์คำว่า `LOGNAME` ออกมาตรงๆ
> - `echo $LOGNAME` → พิมพ์ค่าในตัวแปร เช่น `sudsanguan`

### 🔹 Common Environment Variables ที่ต้องจำ
| ตัวแปร | ความหมาย |
|---|---|
| **`USER`** | ชื่อ user ที่ login อยู่ในปัจจุบัน |
| **`HOME`** | Home directory ของ user ปัจจุบัน |
| **`SHELL`** | Path ของ shell ที่ใช้อยู่ เช่น `/bin/bash` หรือ `zsh` |
| **`LOGNAME`** | ชื่อของ user ปัจจุบัน |
| **`PATH`** | รายการ directories (คั่นด้วย `:`) ที่ระบบใช้ค้นหาคำสั่ง — ค้นตามลำดับจากซ้ายไปขวาแล้วใช้ executable ตัวแรกที่เจอ |
| **`LANG`** | การตั้งค่า locale ปัจจุบัน (ภาษา/การเข้ารหัส เช่น `en_US.UTF-8`) |
| **`TERM`** | ชนิดของ terminal emulation ปัจจุบัน |

---

## 4. Scope: Shell Variables vs. Environment Variables

User ติดต่อกับ environment variables ผ่าน **Shell** (command-line interpreter) โดยตัวแปรมีขอบเขต (scope) ดังนี้:

```mermaid
flowchart TB
    SW["/etc/environment (System-Wide: ทุก User ทุก Terminal)"] -->|"สืบทอด"| GL["Global Environment Variable: export A=10"]
    GL -->|"สืบทอดให้ Child Shell / Script"| CH["Child Shell / Subprocess (เห็น $A)"]
    LC["Local / Shell Variable: B=20"] -.->|"ไม่สืบทอด!"| CH
    LC -->|"แปลงเป็น Global ด้วย export B"| GL
```

| เปรียบเทียบ | Shell / Local Variable | Global Environment Variable |
|---|---|---|
| **ขอบเขต (Scope)** | มีอยู่ **เฉพาะใน shell / terminal ที่สร้างมันเท่านั้น** | เข้าถึงได้จากทุกที่ใน terminal ปัจจุบัน รวมถึง **scripts, programs และ child shells** |
| **การสืบทอด (Inheritance)** | **ไม่ถูกสืบทอด** ไปยัง child shells | **ถูกสืบทอด (inherited)** ไปยัง child shells |
| **วิธีกำหนดค่า** | `B=20` *(ห้ามมีช่องว่างรอบ `=`)* | `export A=10` (หรือ `set NAME=Value` ตามสไลด์) |

---

## 5. คำสั่งจัดการ Environment Variables (`env`, `printenv`, `set`/`unset`, `export`)

| คำสั่ง | หน้าที่ | วิธีใช้สำคัญ |
|---|---|---|
| **`env`** | แสดงรายการ environment variables ปัจจุบันทั้งหมด | `env` |
| **`printenv`** | แสดงค่าของ environment variables ทั้งหมด หรือเฉพาะตัวที่ระบุ | `printenv SHELL`<br>`printenv PATH`<br>`printenv HOME` |
| **`set` / `unset`** | กำหนด (set) หรือยกเลิก (unset) shell และ environment variables | `unset B` |
| **`export`** | กำหนดหรือส่งออก shell variable ให้เป็น **environment variable** | `export A=10` |

> ⭐ **จุดต่างสำคัญระหว่าง `echo` กับ `printenv`:**
> - ใช้ `echo` **ต้องมี `$`** → `echo $SHELL`, `echo $PATH`, `echo $HOME`
> - ใช้ `printenv` **ไม่มี `$` ข้างหน้า** → `printenv SHELL`, `printenv PATH`, `printenv HOME`

### 🔹 สรุปวิธีตั้งค่าทั้ง 3 ระดับ (จากสไลด์ 21–23)

1. **System-Wide Environment Variables** (มีผลทั้งระบบ ทุก user):
   ```bash
   sudo nano /etc/environment
   # ตัวอย่างในไฟล์:
   # PATH="/usr/local/sbin:/usr/local/bin:..."
   # global_variable=1000
   ```
2. **Global Environment Variables** (ใช้ได้ใน terminal นี้ + child shells/scripts):
   ```bash
   export A=10
   echo $A         # 10
   ```
3. **Local Environment Variables** (ใช้ได้เฉพาะ terminal นี้เท่านั้น):
   ```bash
   B=20
   echo $B         # 20
   ```
