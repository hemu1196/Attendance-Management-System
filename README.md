# UniAttend — University Attendance Management System

A client-side HTML5, CSS3, and Vanilla JavaScript web app providing Teacher, Student, and Parent attendance portals with 75% shortage tracking and `localStorage` persistence.

**Links:** [Live Demo (GitHub Pages)](https://hemu1196.github.io/Attendance-Management-System/) · [Source Code](https://github.com/hemu1196/Attendance-Management-System)

---

## Overview

UniAttend demonstrates role-based university attendance workflows without requiring a backend server. All seed data, updates, alerts, and calculations share a single client-side `localStorage` store (`js/database.js`), allowing changes recorded in the Teacher portal to reflect immediately in the Student and Parent views within the same browser.

## Features by Portal

- **Teacher (`teacher_atten.html`):** Student roster, one-click batch Present/Absent controls, 75% shortage flags, alert generation, CSV export, and parent meeting request tracking.
- **Student (`Students_atten.html`):** Subject-wise percentages, exam eligibility badges, a **75% margin/recovery calculator** (safe absences or required consecutive lectures), and notice feed.
- **Parent (`Parent_atten.html`):** Ward selector, monthly color-coded attendance calendar, absence notices, and meeting request submission.

## Screenshot

![UniAttend live web interface](docs/screenshots/attendance-live.png)
*Live interface served on GitHub Pages.*

## Demo Login Accounts (Client-Side Only)

| Role | Username | Password |
|---|---|---|
| Teacher / Faculty | `teacher1` | `teach123` |
| Student | `student1` | `stud123` |
| Parent / Guardian | `parent1` | `parent123` |

## Getting Started

Open `index.html` in a browser or serve locally:
```bash
git clone https://github.com/hemu1196/Attendance-Management-System.git
cd Attendance-Management-System
python3 -m http.server 8000
```
Visit `http://localhost:8000`.

## Known Limitations

- Client-side `localStorage` only; data does not sync across devices or users and credentials are strictly for demonstration.
- No automated tests or CI workflow are currently included.

## Author

**Hemachandra Pinjala** ([@hemu1196](https://github.com/hemu1196))

## License

No license file is currently included in this repository. *(A previous MIT badge was removed because no `LICENSE` file exists.)*
