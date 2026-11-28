/**
 * University Attendance Management System
 * Shared Database & Client-Side State Manager
 * (c) 2025-2026 Hemachandra Pinjala
 */

(function (window) {
  'use strict';

  const DB_KEYS = {
    STUDENTS: 'ams_students',
    COURSES: 'ams_courses',
    ATTENDANCE: 'attendanceData', // Backward compatible with original key
    NOTIFICATIONS: 'ams_notifications',
    MEETING_REQUESTS: 'ams_meeting_requests',
    CURRENT_USER: 'ams_current_user',
    INITIALIZED: 'ams_initialized_v2'
  };

  const DEFAULT_STUDENTS = [
    {
      rollNumber: "CB.SC.U4CSE20001",
      name: "Hemachandra Pinjala",
      class: "CSE-A",
      semester: "VI",
      mobile: "+91 98765 43210",
      email: "hema.pinjala@university.edu",
      parentName: "Mrs. Lakshmi Pinjala",
      parentMobile: "+91 98765 43211",
      parentEmail: "lakshmi.pinjala@example.com",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
    },
    {
      rollNumber: "CB.SC.U4CSE20002",
      name: "Aarav Sharma",
      class: "CSE-A",
      semester: "VI",
      mobile: "+91 98765 43212",
      email: "aarav.sharma@university.edu",
      parentName: "Mr. Rajesh Sharma",
      parentMobile: "+91 98765 43213",
      parentEmail: "rajesh.sharma@example.com",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80"
    },
    {
      rollNumber: "CB.SC.U4CSE20003",
      name: "Ananya Verma",
      class: "CSE-A",
      semester: "VI",
      mobile: "+91 98765 43214",
      email: "ananya.v@university.edu",
      parentName: "Dr. Sunita Verma",
      parentMobile: "+91 98765 43215",
      parentEmail: "sunita.verma@example.com",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
    },
    {
      rollNumber: "CB.SC.U4CSE20004",
      name: "Rohan Kulkarni",
      class: "CSE-A",
      semester: "VI",
      mobile: "+91 98765 43216",
      email: "rohan.k@university.edu",
      parentName: "Mr. Suresh Kulkarni",
      parentMobile: "+91 98765 43217",
      parentEmail: "suresh.kulkarni@example.com",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
    },
    {
      rollNumber: "CB.SC.U4CSE20005",
      name: "Divya Nair",
      class: "CSE-A",
      semester: "VI",
      mobile: "+91 98765 43218",
      email: "divya.nair@university.edu",
      parentName: "Mrs. Geetha Nair",
      parentMobile: "+91 98765 43219",
      parentEmail: "geetha.nair@example.com",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80"
    },
    {
      rollNumber: "CB.SC.U4CSE20006",
      name: "Vikram Aditya",
      class: "CSE-A",
      semester: "VI",
      mobile: "+91 98765 43220",
      email: "vikram.aditya@university.edu",
      parentName: "Mr. Mohan Aditya",
      parentMobile: "+91 98765 43221",
      parentEmail: "mohan.aditya@example.com",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
    }
  ];

  const DEFAULT_COURSES = [
    { code: "CS301", name: "Object Oriented Programming", faculty: "Dr. Ramesh Kumar", credits: 4 },
    { code: "CS302", name: "User Interface Design", faculty: "Prof. K. Swaminathan", credits: 3 },
    { code: "CS303", name: "Discrete Mathematics", faculty: "Dr. P. Sangeetha", credits: 4 },
    { code: "CS304", name: "Linear Algebra", faculty: "Dr. M. Harikrishnan", credits: 3 },
    { code: "CS305", name: "Modern Physics", faculty: "Dr. S. Anand", credits: 3 },
    { code: "CS306", name: "Manufacturing Practice", faculty: "Prof. R. Balaji", credits: 2 }
  ];

  // Helper to generate ISO date string (YYYY-MM-DD)
  function formatDate(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  // Pre-generate seed attendance for the past 25 working days
  function generateSeedAttendance() {
    const records = [];
    const today = new Date();
    const workingDays = [];

    // Find the last 20 weekdays excluding weekends
    for (let i = 28; i >= 1; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const day = d.getDay();
      if (day !== 0 && day !== 6) { // Skip Sat/Sun
        workingDays.push(formatDate(d));
      }
    }

    // Seed patterns per student & course to make percentages realistic & varied
    DEFAULT_STUDENTS.forEach((student, sIdx) => {
      DEFAULT_COURSES.forEach((course, cIdx) => {
        workingDays.forEach((dateStr, dIdx) => {
          // Specific realistic attendance simulation
          let isPresent = true;
          const hash = (sIdx * 17 + cIdx * 11 + dIdx * 7) % 100;

          // Tailor Hemachandra (index 0) to have ~78% overall, with one subject around 71% to trigger alerts
          if (student.rollNumber === "CB.SC.U4CSE20001") {
            if (course.name === "Linear Algebra") {
              // Intentionally lower (~70%) to demonstrate alert system
              isPresent = hash > 32;
            } else if (course.name === "User Interface Design") {
              isPresent = hash > 12; // 88%
            } else {
              isPresent = hash > 22; // ~78%
            }
          } else if (sIdx === 1) {
            // Student 2: High attendance (~92%)
            isPresent = hash > 10;
          } else if (sIdx === 3) {
            // Student 4: Low attendance in multiple courses (~65%)
            isPresent = hash > 38;
          } else {
            isPresent = hash > 20;
          }

          records.push({
            rollNumber: student.rollNumber,
            course: course.name,
            date: dateStr,
            status: isPresent ? 'Present' : 'Absent',
            markedAt: new Date(dateStr + "T09:30:00").toISOString()
          });
        });
      });
    });

    return records;
  }

  const DEFAULT_NOTIFICATIONS = [
    {
      id: "notif-1",
      date: formatDate(new Date()),
      type: "warning",
      title: "Low Attendance Alert (Linear Algebra)",
      message: "Hemachandra Pinjala's attendance in Linear Algebra has fallen below 75% threshold (currently 71%). Immediate improvement required to qualify for mid-term exams.",
      recipientRoll: "CB.SC.U4CSE20001",
      read: false
    },
    {
      id: "notif-2",
      date: formatDate(new Date(Date.now() - 86400000 * 2)),
      type: "info",
      title: "Semester Examination Notice",
      message: "Semester exams begin on 15th of April. Final eligibility lists will be released based on attendance closed on March 31.",
      recipientRoll: "ALL",
      read: true
    }
  ];

  const AMS = {
    init: function () {
      if (!localStorage.getItem(DB_KEYS.INITIALIZED)) {
        localStorage.setItem(DB_KEYS.STUDENTS, JSON.stringify(DEFAULT_STUDENTS));
        localStorage.setItem(DB_KEYS.COURSES, JSON.stringify(DEFAULT_COURSES));
        
        // Only seed attendance if none already exists
        const existingAtt = localStorage.getItem(DB_KEYS.ATTENDANCE);
        if (!existingAtt || JSON.parse(existingAtt).length === 0) {
          localStorage.setItem(DB_KEYS.ATTENDANCE, JSON.stringify(generateSeedAttendance()));
        }

        localStorage.setItem(DB_KEYS.NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
        localStorage.setItem(DB_KEYS.MEETING_REQUESTS, JSON.stringify([]));
        localStorage.setItem(DB_KEYS.INITIALIZED, 'true');
      }
    },

    getStudents: function () {
      try {
        return JSON.parse(localStorage.getItem(DB_KEYS.STUDENTS)) || DEFAULT_STUDENTS;
      } catch (e) {
        return DEFAULT_STUDENTS;
      }
    },

    getCourses: function () {
      try {
        return JSON.parse(localStorage.getItem(DB_KEYS.COURSES)) || DEFAULT_COURSES;
      } catch (e) {
        return DEFAULT_COURSES;
      }
    },

    getAttendance: function () {
      try {
        return JSON.parse(localStorage.getItem(DB_KEYS.ATTENDANCE)) || [];
      } catch (e) {
        return [];
      }
    },

    saveAttendanceRecord: function (record) {
      const all = this.getAttendance();
      const idx = all.findIndex(a => 
        a.rollNumber === record.rollNumber && 
        a.course === record.course && 
        a.date === record.date
      );

      if (idx >= 0) {
        all[idx] = Object.assign({}, all[idx], record);
      } else {
        all.push(record);
      }

      localStorage.setItem(DB_KEYS.ATTENDANCE, JSON.stringify(all));

      // Trigger automated notification if Absent
      if (record.status === 'Absent') {
        this.addNotification({
          type: 'danger',
          title: `Absence Recorded - ${record.course}`,
          message: `Student was marked absent on ${record.date} in ${record.course}.`,
          recipientRoll: record.rollNumber
        });
      }

      return all;
    },

    batchSaveAttendance: function (records) {
      const all = this.getAttendance();
      records.forEach(rec => {
        const idx = all.findIndex(a => 
          a.rollNumber === rec.rollNumber && 
          a.course === rec.course && 
          a.date === rec.date
        );
        if (idx >= 0) {
          all[idx] = Object.assign({}, all[idx], rec);
        } else {
          all.push(rec);
        }

        if (rec.status === 'Absent') {
          this.addNotification({
            type: 'danger',
            title: `Absence Recorded - ${rec.course}`,
            message: `Marked absent on ${rec.date} in ${rec.course}.`,
            recipientRoll: rec.rollNumber
          });
        }
      });
      localStorage.setItem(DB_KEYS.ATTENDANCE, JSON.stringify(all));
      return all;
    },

    getStudentAttendanceSummary: function (rollNumber) {
      const all = this.getAttendance();
      const courses = this.getCourses();
      const studentRecords = all.filter(a => a.rollNumber === rollNumber);

      const summary = courses.map(course => {
        const courseRecords = studentRecords.filter(a => a.course === course.name);
        const present = courseRecords.filter(a => a.status === 'Present').length;
        const absent = courseRecords.filter(a => a.status === 'Absent').length;
        const total = courseRecords.length;
        const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

        // Bunk / Margin calculation for 75% threshold
        let marginText = "";
        let marginType = "safe";

        if (total === 0) {
          marginText = "No classes yet";
          marginType = "neutral";
        } else if (percentage < 75) {
          // Classes needed to reach 75%: ceil((0.75 * total - present) / 0.25) = ceil(3*total - 4*present)
          const needed = Math.max(1, Math.ceil(3 * total - 4 * present));
          marginText = `Must attend next ${needed} class${needed > 1 ? 'es' : ''} to reach 75%`;
          marginType = "critical";
        } else {
          // Classes that can be missed: floor((present - 0.75 * total) / 0.75)
          const canBunk = Math.floor((4 * present - 3 * total) / 3);
          marginText = canBunk > 0 
            ? `Can miss ${canBunk} class${canBunk > 1 ? 'es' : ''} safely` 
            : `On edge (attend next class to maintain >=75%)`;
          marginType = canBunk > 0 ? "safe" : "warning";
        }

        return {
          course: course.name,
          courseCode: course.code,
          faculty: course.faculty,
          credits: course.credits,
          present,
          absent,
          total,
          percentage,
          isLow: percentage < 75 && total > 0,
          marginText,
          marginType
        };
      });

      // Overall totals
      const totalPresent = summary.reduce((sum, s) => sum + s.present, 0);
      const totalClasses = summary.reduce((sum, s) => sum + s.total, 0);
      const overallPercentage = totalClasses > 0 ? Math.round((totalPresent / totalClasses) * 100) : 0;

      return {
        courses: summary,
        totalPresent,
        totalClasses,
        overallPercentage,
        hasLowAttendance: summary.some(s => s.isLow)
      };
    },

    getNotifications: function (rollNumber) {
      try {
        const notifs = JSON.parse(localStorage.getItem(DB_KEYS.NOTIFICATIONS)) || [];
        if (!rollNumber) return notifs;
        return notifs.filter(n => n.recipientRoll === rollNumber || n.recipientRoll === 'ALL');
      } catch (e) {
        return [];
      }
    },

    addNotification: function (notif) {
      const notifs = this.getNotifications();
      const newNotif = Object.assign({
        id: 'notif-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        date: formatDate(new Date()),
        read: false
      }, notif);
      notifs.unshift(newNotif);
      localStorage.setItem(DB_KEYS.NOTIFICATIONS, JSON.stringify(notifs.slice(0, 50)));
      return newNotif;
    },

    getMeetingRequests: function () {
      try {
        return JSON.parse(localStorage.getItem(DB_KEYS.MEETING_REQUESTS)) || [];
      } catch (e) {
        return [];
      }
    },

    addMeetingRequest: function (request) {
      const list = this.getMeetingRequests();
      const newReq = Object.assign({
        id: 'req-' + Date.now(),
        date: formatDate(new Date()),
        status: 'Pending'
      }, request);
      list.unshift(newReq);
      localStorage.setItem(DB_KEYS.MEETING_REQUESTS, JSON.stringify(list));
      return newReq;
    },

    // Session Management
    setCurrentUser: function (user) {
      localStorage.setItem(DB_KEYS.CURRENT_USER, JSON.stringify(user));
    },

    getCurrentUser: function () {
      try {
        return JSON.parse(localStorage.getItem(DB_KEYS.CURRENT_USER));
      } catch (e) {
        return null;
      }
    },

    logout: function () {
      localStorage.removeItem(DB_KEYS.CURRENT_USER);
      this.showToast("Logged out successfully", "info");
      setTimeout(() => {
        window.location.href = "index1.html";
      }, 500);
    },

    // UI Toast System
    showToast: function (message, type = 'info', duration = 3500) {
      let toastContainer = document.getElementById('ams-toast-container');
      if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'ams-toast-container';
        toastContainer.style.cssText = `
          position: fixed;
          top: 24px;
          right: 24px;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          gap: 10px;
          pointer-events: none;
        `;
        document.body.appendChild(toastContainer);
      }

      const toast = document.createElement('div');
      toast.style.cssText = `
        min-width: 280px;
        max-width: 420px;
        padding: 14px 18px;
        border-radius: 12px;
        color: #fff;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 10px 25px rgba(0,0,0,0.18);
        display: flex;
        align-items: center;
        gap: 12px;
        transform: translateX(120%);
        transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
        opacity: 0;
        pointer-events: auto;
      `;

      let bg = '#1e293b';
      let icon = 'ℹ️';
      if (type === 'success') { bg = '#059669'; icon = '✅'; }
      else if (type === 'danger' || type === 'error') { bg = '#dc2626'; icon = '⚠️'; }
      else if (type === 'warning') { bg = '#d97706'; icon = '🔔'; }
      else if (type === 'info') { bg = '#2563eb'; icon = 'ℹ️'; }

      toast.style.backgroundColor = bg;
      toast.innerHTML = `<span>${icon}</span><span style="flex: 1;">${message}</span>`;
      toastContainer.appendChild(toast);

      requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
        toast.style.opacity = '1';
      });

      setTimeout(() => {
        toast.style.transform = 'translateX(120%)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 350);
      }, duration);
    },

    // Export Table Data to CSV
    exportToCSV: function (filename, rows) {
      const processRow = function (row) {
        let finalVal = '';
        for (let j = 0; j < row.length; j++) {
          let innerValue = row[j] === null || row[j] === undefined ? '' : row[j].toString();
          if (row[j] instanceof Date) {
            innerValue = row[j].toLocaleString();
          }
          let result = innerValue.replace(/"/g, '""');
          if (result.search(/("|,|\n)/g) >= 0)
            result = '"' + result + '"';
          if (j > 0)
            finalVal += ',';
          finalVal += result;
        }
        return finalVal + '\n';
      };

      let csvFile = '';
      for (let i = 0; i < rows.length; i++) {
        csvFile += processRow(rows[i]);
      }

      const blob = new Blob([csvFile], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement("a");
      if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute("href", url);
        link.setAttribute("download", filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    }
  };

  // Initialize data on load
  AMS.init();
  window.AMS = AMS;

})(window);
