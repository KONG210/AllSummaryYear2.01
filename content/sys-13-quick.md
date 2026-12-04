# Lab 13 · สรุปก่อนสอบ

> 🎯 **ฝึก:** [แบบฝึกหัด Lab 13](#sys-13-quiz) · [ข้อสอบจำลอง Lab 9–15](#exam:sys) · [สรุปละเอียด](#sys-13)

- `init` / `systemd` = **`PID 1`** เสมอ (`ps -p 1`, `pidof systemd`)
- Shutdown: `shutdown -h now` / `+10`, `-r now` (reboot), `-c` (cancel), `poweroff`, `reboot` · recovery mode เข้า GRUB ด้วย Shift/Esc
- Users: `adduser`, `useradd -m`, `passwd`, `usermod -aG group user`, `groupadd`, `deluser`/`userdel -r`, `id`, `groups`
  - **`/etc/passwd`** (ข้อมูล user) · **`/etc/shadow`** (hash รหัสผ่าน, root เท่านั้น) · **`/etc/group`** (กลุ่ม)
- Monitoring: `top`, `htop`, `ps aux`, `free -h`, `df -h`, `du -sh`, `uptime`, `who`, `w`, `last`
- Cron: `crontab -e / -l` · **5 ช่อง:** `นาที ชั่วโมง วันที่ เดือน วันสัปดาห์` · `*/5 * * * *` = ทุก 5 นาที
- **`~/.profile`** = login shell (`PATH`) · **`~/.bashrc`** = interactive shell (`HISTSIZE`, `PS1`, `alias`)
- Logs: **`wtmp`** (`last` · login/reboot) · **`syslog`** (ระบบทั่วไป) · **`auth.log`** (ยืนยันตัวตน `sudo`, `ssh`)
