# Grade Report Generator

A modern **Grade Report Generator** built with **React** and **Tailwind CSS**. The application allows students to enter their course details, credits, and grades, automatically calculate their **Semester Grade Point Average (SGPA)**, and generate a professional PDF grade report.

---

## Preview

![Grade Report Generator](./public/preview.jpg)

---

## Features

- Add multiple courses dynamically
- Automatic grade point calculation
- Real-time SGPA calculation
- Generate and download a professional PDF report
- Displays:
  - Total Courses
  - Total Credits Earned
  - Total Grade Points
  - SGPA
- Built-in Grade Scale Reference
- Modern and responsive user interface

---

## Built With

- **React**
- **Vite**
- **Tailwind CSS**
- **JavaScript (ES6+)**
- **React Icons**
- **jsPDF**

---

## Project Structure

```text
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
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

---


## SGPA Calculation

The application calculates SGPA using the standard formula:

```text
SGPA = Σ(Credit × Grade Point) / Σ(Credits)
```

### Example

| Course | Credits | Grade | Grade Point |
| ------- | -------: | :---: | ----------: |
| Math | 4 | O | 10 |
| Physics | 3 | A+ | 9 |
| Java | 4 | A | 8 |

```text
Total Grade Points = (4 × 10) + (3 × 9) + (4 × 8)
                   = 99

Total Credits = 11

SGPA = 99 / 11 = 9.00
```

---

## Supported Grades

| Grade | Description | Grade Point |
| :---: | ----------- | ----------: |
| O | Outstanding | 10 |
| A+ | Excellent | 9 |
| A | Very Good | 8 |
| B+ | Good | 7 |
| B | Above Average | 6 |
| C | Average | 5 |
| U | Fail | 0 |

---

## PDF Report

The generated PDF report includes:

- Course Name
- Credits
- Grade
- Grade Point
- Total Credits Earned
- SGPA
- Result Status

---

## Live Demo

🔗 **https://sethupathy03.github.io/grade-report-generator/**

---

## Author

**Sethupathy V**

- **GitHub:** https://github.com/sethupathy03
- **LinkedIn:** https://linkedin.com/in/sethupathyv

---
