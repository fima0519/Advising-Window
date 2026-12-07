# Online Advising System

A responsive web-based course advising interface designed for North South University (NSU) students. The system allows students to browse the course catalog, check seat availability, add or drop courses, monitor selected credits, and manage their advising selections.

## Features

### 1. Course Catalog
- Displays available courses with course code and title.
- Shows section, faculty, credits, prerequisites, class schedule, and room.
- Displays total seats and available seats.
- Uses visual status indicators for:
  - Course Completed
  - Advised
  - Section Full
  - Prerequisite Not Done

### 2. Course Search
- Search courses by course code.
- Search courses by course title.
- Dynamically filters the catalog as the user types.

### 3. Course Selection
- Add courses to the selected courses list.
- Automatically adds a corresponding laboratory course when available for a selected base course.
- Drop previously selected courses.
- Updates available seats when courses are added or dropped.

### 4. Selected Courses Management
- Displays selected courses.
- Shows section, credits, and class schedule.
- Indicates whether a course has been saved.
- Calculates total selected credits automatically.

### 5. Save and Discard Changes
- Save selected courses.
- Discard unsaved changes.
- Restore the previous saved selection.

### 6. Advising Timer
- Includes a 15-minute countdown timer.
- Displays the remaining advising time.
- Shows a notification when the advising session expires.

### 7. Responsive Design
- Desktop and tablet layouts use course tables.
- Mobile layouts use course cards.
- Includes a responsive student profile and logout menu.
- Provides independent scrolling for course panels.

## Technologies Used

- **HTML5** – Page structure and content.
- **CSS3** – Custom styling and scrollbar design.
- **Tailwind CSS v4** – Utility-first styling and custom theme.
- **JavaScript (Vanilla JS)** – Course rendering, searching, selection, seat updates, and timer functionality.
- **Google Fonts (Inter)** – Typography.
- **Material Symbols** – Interface icons.

## Project Structure

```text
NSU-Online-Advising/
│
├── index.html
│
├── src/
│   ├── input.css
│   └── output.css
│
├── js/
│   └── script.js
│
└── README.md
```

## Installation and Setup

### Prerequisites
- [Node.js](https://nodejs.org/)
- Visual Studio Code (recommended)
- A modern web browser

### Step 1: Clone or Download the Project

Download the project or clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd NSU-Online-Advising
```

### Step 2: Install Tailwind CSS v4

Install Tailwind CSS and its CLI:

```bash
npm install -D tailwindcss @tailwindcss/cli
```

### Step 3: Build the CSS

Generate the output CSS file:

```bash
npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch
```

Keep this terminal running while developing so Tailwind can rebuild the CSS when your files change.

### Step 4: Run the Application

Open `index.html` using the VS Code Live Server extension.

Alternatively, open the project using another local development server.

## Initial Demo Data

The JavaScript file includes sample course catalog data, including:

- CSE110 – Programming Language I
- CSE110 LAB – Programming Language I Lab
- CSE107 – Object Oriented Programming
- CSE108 – Digital Logic Design
- CSE201 – Data Structures & Algorithms
- CSE109 – Discrete Mathematics
- BUS101 – Introduction to Business
- ENG102 – Introduction to Composition
- MAT120 – Calculus and Analytic Geometry I
- PHY107 – Physics I

The initial selected courses are CSE110, CSE107, and CSE201.

## Important Notes

- This project currently uses predefined JavaScript demo data.
- Course selections and seat availability are managed on the client side.
- Saving changes updates the local application state; it does not store data in a database.
- Refreshing the page resets the application to its initial demo data.
- No university authentication system or backend API is currently connected.

## Future Improvements

- Integrate a database for student and course information.
- Implement student authentication.
- Connect real-time course seat availability through an API.
- Add prerequisite validation.
- Implement class schedule conflict detection.
- Add maximum credit-hour validation.
- Store advising selections persistently.
- Integrate the actual NSU student advising workflow.

## Project Purpose

This project demonstrates a responsive university course advising interface with interactive course management features. It is intended as a front-end prototype of an online academic advising system for North South University.
