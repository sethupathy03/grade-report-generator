# Grade Report Generator

A modern **Grade Report Generator** built with **React** and **Tailwind CSS**. The application allows students to enter their subjects, credits, and grades, automatically calculate their SGPA, and generate a professional PDF grade report.

---

## Preview

![Grade Report Generator](./public/preview.jpg)

---

## Features

-  Add unlimited subjects
-  Automatic Grade Point calculation
-  Real-time SGPA calculation
-  Displays:
  - Total Subjects
  - Total Credits
  - Grade Points Earned
-  Grade Scale Reference
-  Export Grade Report as PDF

---

## Built With

- React
- Vite
- Tailwind CSS
- JavaScript (ES6+)
- React Icons
- jsPDF

---

## Project Structure


grade-report-generator/
│
├── public/
│   ├── favicon.svg
│   └── preview.jpg
│
├── src/
│   ├── components/
│   │   ├── GradeScale.jsx
│   │   ├── Header.jsx
│   │   ├── Navbar.jsx
│   │   ├── ResultCard.jsx
│   │   ├── Subject.jsx
│   │   └── SubjectDetails.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
│
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js



## SGPA Calculation

The application calculates SGPA using the standard formula:


SGPA = Σ(Credit × Grade Point) / Σ(Credits)


Example:

| Subject | Credits | Grade | Grade Point |
|----------|--------:|-------|------------:|
| Math | 4 | O | 10 |
| Physics | 3 | A+ | 9 |
| Java | 4 | A | 8 |


Total Grade Points = (4×10) + (3×9) + (4×8)

Total Credits = 11

SGPA = Grade Points / Total Credits
```

---

## Supported Grades

| Grade | Points |
|--------|-------:|
| O | 10 |
| A+ | 9 |
| A | 8 |
| B+ | 7 |
| B | 6 |
| C | 5 |
| U | 0 |

---

## PDF Report

Generate a professional grade report in PDF format containing:

- Course Name
- Credits
- Grades
- Grade Points
- Total Credits Earned
- SGPA
- Result Status

---

## Live Demo

https://sethupathy03.github.io/grade-report-generator/

---

## Author

**Sethupathy V**

GitHub: https://github.com/sethupathy03

LinkedIn: https://linkedin.com/in/sethupathyv