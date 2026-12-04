# Lab 15 · สรุปก่อนสอบ

> 🎯 **ฝึก:** [แบบฝึกหัด Lab 15](#sys-15-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปละเอียด](#sys-15)

- **IT Architecture:** **Servers · Networks · Databases** · Infrastructure Mgmt = **Storage / Systems / Network** · เฝ้าดู CPU, RAM, Network, Storage I/O, Temp, Processes
- **Closed Loop Monitoring (4 ขั้น):** **Collect** (What/Where/When) → **Analyze** (Metrics, Thresholds, Reasoning) → **Implement** (Alerts/Remedy) → **Optimize** (Service assurance, Trigger & Action)
- **Nagios:** open-source monitoring & alerting (Agent-based & Agentless, Web + CLI) · ใช้ parent host แยก **Down** vs **Unreachable**
- **ติดตั้ง Nagios Core (สำคัญ):**
  1. `dpkg -l selinux*` (เช็กว่าปิดอยู่) → `apt install` Apache2, PHP, gcc, openssl...
  2. `./configure --with-httpd-conf=/etc/apache2/sites-enabled` → `make all`
  3. `make install-groups-users` + **`usermod -a -G nagios www-data`**
  4. `make install` → `install-daemoninit` → `install-commandmode` → `install-config` → `install-webconf`
  5. **`a2enmod rewrite`** + **`a2enmod cgi`** → `ufw allow Apache` → **`htpasswd -c /usr/local/nagios/etc/htpasswd.users nagiosadmin`**
  6. `systemctl restart apache2.service` + `systemctl start nagios.service` → เข้า `http://IP/nagios`
- **Error `check_load ... No such file or directory`:** ลงแค่ Core ยังไม่ลง **Nagios Plugins** → ลง prerequisites → `./configure` → `make` → `make install` → กด **Re-schedule the next check**
- **คุม service:** `sudo systemctl start|stop|restart|status nagios.service`
