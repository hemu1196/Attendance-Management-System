# University Attendance Management System (UniAttend) 🎓

[![Live Demo](https://img.shields.io/badge/demo-online-brightgreen.svg)](https://hemu1196.github.io/Attendance-Management-System/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A modern, responsive, client-side **University Attendance Management System** built with **HTML5, CSS3, and JavaScript**. Designed to streamline attendance tracking and foster transparency between **Teachers**, **Students**, and **Parents** with zero server backend required.

🌐 **Live GitHub Pages URL:** [https://hemu1196.github.io/Attendance-Management-System/](https://hemu1196.github.io/Attendance-Management-System/)

---

## 🔑 Demo Login Credentials

For quick evaluation and testing, you can sign in directly or use the **1-Click Demo Fill** button on the login page:

| Role | Username | Password | Dashboard Features |
| :--- | :--- | :--- | :--- |
| 👨‍🏫 **Teacher / Faculty** | `teacher1` | `teach123` | Mark single or batch attendance, export CSV, dispatch 75% shortage notices, view parent meeting requests |
| 👨‍🎓 **Student** | `student1` | `stud123` | Real-time aggregate %, subject breakdown, smart **Bunk / Margin Calculator**, alerts feed |
| 👨‍👩‍👧 **Parent / Guardian** | `parent1` | `parent123` | Ward monitoring, monthly calendar heatmap, absence notifications, request faculty discussions |

---

## 🌟 Key Highlights & Features

### 👨‍🏫 Faculty / Teacher Portal (`teacher_atten.html`)
- **Interactive Student Roster:** View students by course section, date, and status.
- **1-Click Batch Controls:** "All Present" / "All Absent" batch buttons for swift classroom recording.
- **Real-Time 75% Shortage Tracker:** Instantly flags students with aggregate course attendance below 75%.
- **Automated Warning Dispatcher:** Generates and sends formal alerts to defaulter students and their parents.
- **CSV Attendance Export:** Download class attendance logs formatted as CSV spreadsheets.
- **Parent Meeting Requests:** Review and mark status on discussion requests submitted by guardians.

### 👨‍🎓 Student Portal (`Students_atten.html`)
- **Student Profile & Standing:** Displays roll number, section, semester, and examination eligibility badge.
- **Subject-Wise Progress Bars:** Visual percentage bars and ratios for every registered engineering course.
- **Smart 75% Bunk / Margin Calculator:**
  - *If >= 75%:* Calculates exactly how many classes you can afford to skip safely.
  - *If < 75%:* Calculates precisely how many upcoming lectures you must attend consecutively to regain eligibility.
- **In-App Notice Center:** Receive notifications for recorded absences and low attendance warnings.

### 👨‍👩‍👧 Parent Portal (`Parent_atten.html`)
- **Ward Selector:** Seamlessly switch between wards to review their attendance records.
- **Monthly Calendar Heatmap:** Daily attendance visualizer with color-coded markers for Present, Absent, and Holidays/Weekends.
- **Automated Absence Alerts:** Immediate banner alerts if your child was marked absent in today's lectures.
- **Direct Faculty Connect:** Submit meeting discussion requests with reasons and preferred time slots.

---

## 🏗️ Architecture & Storage Design

UniAttend is 100% **serverless and lightweight**:
- **Data Persistence:** Utilizes a unified client-side storage architecture (`localStorage`) via `js/database.js`.
- **Cross-Role Reactivity:** When a teacher marks a student absent or saves a new lecture date, the student and parent portals reflect the changes in real-time.
- **Seed Data Engine:** Automatically pre-populates realistic university demo attendance records, courses, and notifications upon first launch so visitors can immediately explore all features.
- **UI & Toast System:** Custom floating toast notifications replace standard blocking `alert()` popups for a smoother user experience.

---

## 📁 Project Structure

```
Attendance-Management-System/
├── index.html            # Modern University Landing Page & Features
├── index1.html           # Authentication Portal with 1-Click Role Fill
├── teacher_atten.html    # Faculty Lecture Attendance & Alert Management
├── Students_atten.html   # Student Dashboard with Smart Margin Calculator
├── Parent_atten.html     # Guardian Portal with Monthly Calendar Heatmap
├── css/
│   └── style.css         # Modern Design System (Plus Jakarta Sans, Cards, Badges)
├── js/
│   └── database.js       # Shared State, Seed Data, Calculations & CSV Exporter
└── README.md             # Project Documentation & Usage Guide
```

---

## 🚀 Running Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hemu1196/Attendance-Management-System.git
   cd Attendance-Management-System
   ```

2. **Open in any modern browser:**
   Simply double-click `index.html` or open it using a local static server:
   ```bash
   # Python 3
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000` in your web browser.

---

## 👨‍💻 Author

**Hemachandra Pinjala**
- **GitHub:** [@hemu1196](https://github.com/hemu1196)
- **Project Repo:** [Attendance-Management-System](https://github.com/hemu1196/Attendance-Management-System)

---

## 📄 License & Credits

Developed by **Hemachandra Pinjala** for educational and university attendance tracking use. Free to use and customize.
