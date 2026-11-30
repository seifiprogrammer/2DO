# 2DO — Get Things Done

A modern, minimal, and intuitive task management application designed to help you organize your daily tasks, track your progress, and stay productive.

## Live Demo

🚀 [Open 2DO](https://seifiprogrammer.github.io/2DO/)

## Tech Stack

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![MIT License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## Preview

![2DO Application Preview](assets/preview.png)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Data Persistence](#data-persistence)
- [Future Improvements](#future-improvements)
- [License](#license)
- [Author](#author)

---

## Overview

**2DO** is a lightweight task management application built with HTML, CSS, and vanilla JavaScript.

It provides a simple and intuitive interface for creating tasks, managing daily activities, tracking completed tasks, and monitoring your remaining workload.

The application uses the browser's LocalStorage API to preserve task data without requiring a backend or database.

## Features

- **Create Tasks** — Add new tasks with custom names and descriptions.
- **Task Details** — View individual task descriptions in a Bootstrap modal.
- **Delete Tasks** — Remove tasks that are no longer needed.
- **Task Completion** — Mark tasks as completed using interactive checkboxes.
- **Progress Tracking** — Monitor completed and remaining tasks in real time.
- **Persistent Storage** — Automatically save tasks and their completion status using LocalStorage.
- **Unique Task IDs** — Assign unique identifiers to individual tasks.

## Tech Stack

| Technology              | Purpose                                |
| ----------------------- | -------------------------------------- |
| HTML5                   | Application structure                  |
| CSS3                    | Styling and visual design              |
| JavaScript (Vanilla JS) | Application logic and DOM manipulation |
| Bootstrap 5.3           | Grid system and modal components       |
| LocalStorage API        | Client-side data persistence           |

## Project Structure

```text
2DO/
│
├── assets/
│   │
│   ├── favicon/
│   │   ├── apple-touch-icon.png
│   │   ├── favicon-96x96.png
│   │   ├── favicon.ico
│   │   ├── favicon.svg
│   │   ├── site.webmanifest
│   │   ├── web-app-manifest-192x192.png
│   │   └── web-app-manifest-512x512.png
│   │
│   ├── images/
│   │   ├── background.jpg
│   │   ├── target-arrow-transparent.webp
│   │   ├── target-arrow.webp
│   │   └── tick.webp
│   │
│   └── preview.png
│
├── index.html
├── style.css
├── script.js
│
├── .gitignore
├── .gitattributes
├── LICENSE
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone https://github.com/seifiprogrammer/2DO.git
```

### 2. Navigate to the project directory

```bash
cd 2DO
```

### 3. Run the application

Open `index.html` in your browser.

For a better development experience, you can use the Live Server extension in Visual Studio Code.

## Data Persistence

2DO uses the browser's **LocalStorage API** to store task information.

The following data is preserved:

- Task IDs
- Task names
- Task descriptions
- Task completion status

All data is stored locally in the user's browser, so tasks remain available after refreshing the page.

**Note:** Data is specific to the browser and device being used. It is not synchronized across different browsers or devices.

## Future Improvements

The following features are planned for future versions:

- [ ] Edit existing tasks.
- [ ] Filter tasks by All, Active, and Completed.
- [ ] Add task priorities.
- [ ] Set task deadlines and due dates.
- [ ] Search and filter tasks.
- [ ] Improve productivity statistics.
- [ ] Add Dark and Light themes.

## License

This project is licensed under the [MIT License](LICENSE).

## Author

**seifiprogrammer**

GitHub: [@seifiprogrammer](https://github.com/seifiprogrammer)

---

<p align="center">
  <strong>Stay focused. Stay productive. Get things done.</strong>
</p>