# Lab 15 · System Monitoring & Nagios

> 🎯 **ฝึกบทนี้:** [แบบฝึกหัด](#sys-15-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [เรียงลำดับ & จับคู่](#match:sys-cmds) · [สรุปย่อก่อนสอบ](#sys-15-quick)

> 📌 ITDS212 Computer System Lab #15 · รศ.ดร.สุดสงวน งามสุริยโรจน์ & ดร.วรรณรัช สันติอมรทัต · November 17, 2026

## ภาพรวมของแล็บ

> ⚡ **สรุป 10 วิ:** **IT Architecture** ประกอบด้วย **Servers, Networks, Databases** (ดูแล 3 ด้าน: Storage / Systems / Network management) · **System Monitoring** ใช้กรอบ **Closed Loop Monitoring** 4 ขั้น (**Collect → Analyze → Implement → Optimize**) · **Nagios** เป็นเครื่องมือ open-source สำหรับเฝ้าระวังและแจ้งเตือน โดยต้องลง **ทั้ง 2 ส่วน**: **Nagios Core engine** (compile + Apache `rewrite`/`cgi` + `ufw` + สร้าง user `nagiosadmin` ด้วย `htpasswd`) และ **Nagios Plugins** (ไม่งั้นจะฟ้อง `check_load ... No such file or directory`)

---

## 1. IT Architecture & Infrastructure Management

### 🔹 องค์ประกอบหลักของ IT Architecture
- **Main Components:** **Servers**, **Networks**, **Databases** (ในภาพรวมเชื่อมตั้งแต่ Home/Mobile/Enterprise Network → Core/Metro/Edge/Access Network → Data Center Switches & Servers)
- **ตัวชี้วัดที่ติดตาม (System Performance Monitoring):** CPU Usage, Memory (RAM), Network Traffic, Storage I/O, Temperature, Processes

### 🔹 3 Components of Infrastructure Management
| ด้านการจัดการ | ดูแลอะไร (Handles) | งานหลัก (Tasks) |
|---|---|---|
| **Storage management** | อุปกรณ์จัดเก็บข้อมูล เช่น hard drives, cloud databases | Backup & recovery, capacity planning, monitor storage performance |
| **Systems management** | Servers และระบบคอมพิวเตอร์อื่นๆ | ติดตั้ง updates, monitor system performance, จัดการ accounts |
| **Network management** | Network infrastructure เช่น routers, switches, firewalls | ตั้งค่าอุปกรณ์เครือข่าย, monitor traffic, troubleshoot connectivity |

### 🔹 6 หน้าที่ของ Infrastructure Manager
1. **System security:** ติดตั้ง ดูแล อัปเดต และซ่อมแซมระบบป้องกันภัยไซเบอร์
2. **Standards and procedures:** สร้างและบังคับใช้ best practices ด้าน security และ data management
3. **Performance monitoring:** ทำให้ระบบออนไลน์และทำงานราบรื่นเสมอ
4. **Capacity planning:** พยากรณ์ความต้องการด้าน IT (storage และ processing power)
5. **Documentation and reporting:** เก็บบันทึก security events, service interruptions และ IT audits
6. **Troubleshooting:** วินิจฉัยและแก้ไขปัญหาของระบบ

---

## 2. System Monitoring Concepts (Closed Loop Framework)

```mermaid
flowchart LR
    C["1. Collect (What / Where / When to monitor)"] --> A["2. Analyze (Purpose, Data sources, Metrics, Thresholds, Reasoning)"]
    A --> I["3. Implement (รันการตัดสินใจบนระบบจริง & แจ้ง Intelligent Alerts)"]
    I --> O["4. Optimize (ปรับ Monitoring instances, Service assurance, Trigger & Action)"]
    O --> C
```

| ขั้นตอน | รายละเอียดสำคัญ |
|---|---|
| **1. Collect** | กำหนด **What** to monitor (ดูอะไร), **Where** to monitor (จุดไหน), **When** to monitor (ความถี่) |
| **2. Analyze** | วิเคราะห์จาก data sources ด้วย **Metrics, Thresholds, Reasoning** (เช่น ตรวจจับ Path Validation Failure / Assurance Deviation) |
| **3. Implement** | นำผลการตัดสินใจไปปฏิบัติจริงบน infrastructure และระบบ monitoring (Apply the remedy; Intelligent Alerts) |
| **4. Optimize** | ปรับปรุง monitoring instances, **Service assurance**, และ **Trigger & Action** เมื่อมี Service/Topology change |

---

## 3. Nagios คืออะไรและทำงานอย่างไร?

- **Nagios** คือระบบ **open-source** สำหรับเฝ้าระวัง (monitor) และแจ้งเตือน (alert) โครงสร้างพื้นฐาน IT, เครือข่าย และแอปพลิเคชัน
- รองรับทั้ง **Agent-based** และ **Agentless** monitoring, มีทั้ง **Command-line** และ **Web-based interface** (ผ่าน Apache), พร้อม **Dashboards & Alerts** และ **Plugins & Scripts**

### 🔹 8 ความสามารถเด่นของ Nagios (Features)
1. Monitor **network services** (`SMTP`, `POP3`, `HTTP`, `NNTP`, `PING` ฯลฯ)
2. Monitor **host resources** (processor load, disk usage ฯลฯ)
3. **Simple plugin style:** เขียน service check เพิ่มเองได้ง่าย + รัน check แบบขนาน (parallelized)
4. กำหนดลำดับชั้นเครือข่ายด้วย **"parent" hosts** → **แยกออกระหว่างเครื่องที่ Down กับเครื่องที่ Unreachable!** *(ถ้า parent ล่ม ตัวลูกจะเป็น Unreachable)*
5. ส่ง **Notifications** เมื่อเกิดปัญหาและเมื่อแก้ไขแล้ว (E-mail, SMS/Pager หรือวิธีที่กำหนดเอง)
6. กำหนด **Event handlers** รันระหว่างเกิดเหตุเพื่อแก้ปัญหาเชิงรุก
7. **Automatic log file rotation** หมุนเวียนไฟล์ log อัตโนมัติ
8. รองรับ **redundant monitoring hosts** และ web interface ดูสถานะเครือข่าย ประวัติ notification และ log

---

## 4. ขั้นตอนติดตั้ง Nagios Core + Nagios Plugins (Ubuntu 22.x / 24.x)

### 🔹 ขั้นที่ 1: ติดตั้ง Nagios Core Engine
```bash
# 1) ตรวจว่า SELinux ปิดอยู่ (ปกติ Ubuntu ไม่มีแพ็กเกจนี้)
sudo dpkg -l selinux*

# 2) ติดตั้งแพ็กเกจจำเป็น (Apache2, PHP, compiler, OpenSSL)
sudo apt update
sudo apt install -y autoconf gcc libc6 make wget unzip apache2 php libapache2-mod-php libgd-dev ufw
sudo apt install -y openssl libssl-dev

# 3) ดาวน์โหลด source ล่าสุดลง /tmp แล้วแตกไฟล์
cd /tmp
wget -O nagioscore.tar.gz $(wget -q -O - https://api.github.com/repos/NagiosEnterprises/nagioscore/releases/latest | grep '"browser_download_url":' | grep -o 'https://[^"]*')
tar xzf nagioscore.tar.gz

# 4) Configure และ Compile
cd /tmp/nagios-*
sudo ./configure --with-httpd-conf=/etc/apache2/sites-enabled
sudo make all

# 5) สร้าง user/group "nagios" และเพิ่ม www-data เข้ากลุ่ม nagios
sudo make install-groups-users
sudo usermod -a -G nagios www-data

# 6) ติดตั้ง binaries, service daemon, command mode และ config
sudo make install
sudo make install-daemoninit
sudo make install-commandmode
sudo make install-config

# 7) ติดตั้ง Apache config และเปิด modules ที่ต้องใช้
sudo make install-webconf
sudo a2enmod rewrite
sudo a2enmod cgi

# 8) เปิด Firewall ให้ Apache
sudo ufw allow Apache
sudo ufw reload

# 9) สร้างบัญชี login หน้าเว็บชื่อ nagiosadmin (ห้ามลืมรหัสผ่าน!)
sudo htpasswd -c /usr/local/nagios/etc/htpasswd.users nagiosadmin

# 10) รีสตาร์ต Apache และเริ่ม Nagios
sudo systemctl restart apache2.service
sudo systemctl start nagios.service
```
- เข้าเว็บที่ `http://<server-ip>/nagios` แล้ว login ด้วย **`nagiosadmin`**

### 🔹 ขั้นที่ 2: แก้ Error โดยติดตั้ง Nagios Plugins
> ⚠️ **Error ที่พบบ่อยหลังลงแค่ Core:** ในหน้า Hosts/Services จะขึ้นสีแดงว่า
> `(No output on stdout) stderr: execvp(/usr/local/nagios/libexec/check_load, ...) failed. errno is 2: No such file or directory`
> **สาเหตุ:** มีแค่ Nagios Core engine ยังไม่มีไฟล์ plugin (`check_load`, `check_ping` ฯลฯ) ใน `/usr/local/nagios/libexec/`

```bash
# 1) ติดตั้ง prerequisites สำหรับ plugins
sudo apt-get install -y autoconf gcc libc6 libmcrypt-dev make libssl-dev wget bc gawk dc build-essential snmp libnet-snmp-perl gettext

# 2) ดาวน์โหลดและแตกไฟล์ nagios-plugins
cd /tmp
wget -O nagios-plugins.tar.gz $(wget -q -O - https://api.github.com/repos/nagios-plugins/nagios-plugins/releases/latest | grep '"browser_download_url":' | grep -o 'https://[^"]*')
tar zxf nagios-plugins.tar.gz

# 3) Compile และติดตั้ง
cd /tmp/nagios-plugins-2.4.xxx
sudo ./configure
sudo make
sudo make install
```
- กลับไปที่ `http://<ip>/nagios` → เปิด host/service แล้วกด **"Re-schedule the next check"** ในเมนู Commands → สถานะจะหาย error และเปลี่ยนเป็น `UP` / `PING OK`

### 🔹 คำสั่งจัดการ Nagios Service (Ubuntu 22.x / 24.x)
```bash
sudo systemctl start nagios.service
sudo systemctl stop nagios.service
sudo systemctl restart nagios.service
sudo systemctl status nagios.service
```

<details>
<summary>สรุปลำดับคำสั่ง make ทั้ง 7 ตัวตอนติดตั้ง Nagios Core (จำง่ายสำหรับข้อสอบ)</summary>

1. `./configure --with-httpd-conf=/etc/apache2/sites-enabled` (ชี้ที่เก็บ config ของ Apache)
2. `sudo make all` (compile โปรแกรมหลักและ CGIs)
3. `sudo make install-groups-users` (สร้าง user/group `nagios`) + `sudo usermod -a -G nagios www-data`
4. `sudo make install` (ติดตั้ง binaries)
5. `sudo make install-daemoninit` (ติดตั้งไฟล์ service สำหรับ systemd)
6. `sudo make install-commandmode` (ตั้งค่า external command directory)
7. `sudo make install-config` (ติดตั้งไฟล์ config ตัวอย่างลง `/usr/local/nagios/etc`)
8. `sudo make install-webconf` (ติดตั้ง Apache config ลง `sites-enabled/nagios.conf`) → ตามด้วย `a2enmod rewrite`, `a2enmod cgi`, `htpasswd`

</details>
