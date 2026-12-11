# GURUKULA – Digital Ancient Indian Education System

A multi-page, responsive educational web application built with **HTML, CSS, JavaScript, LocalStorage, and JSON**—combining ancient Indian Gurukula values with modern interactive learning.

## Project File Structure

```
gurukula-digital/
├── index.html          # Home Page (Hero, Intro, History, Guru–Shishya, Mission & Vision)
├── auth.html           # Student Registration, Login & Profile (LocalStorage)
├── dashboard.html      # Student Dashboard & Digital Achievement Badges
├── learning.html       # 6 Traditional Learning Modules + Interactive Quizzes
├── sanskrit.html       # Sanskrit Alphabet, Words (English & Kannada), Sentences & Shloka of the Day
├── routine.html        # Interactive Daily Gurukula Routine Tracker & Practical Life Skills
├── yoga.html           # Yoga Tutorials, Surya Namaskar, Breathing Coach & Meditation Timer
├── library.html        # Searchable & Filterable Digital Library + Reader Modal
├── guru.html           # Guru (Teacher) Dashboard: Upload Materials, Quizzes & Feedback
├── chatbot.html        # AI Gurukula Chatbot (plus floating widget on all pages)
├── css/style.css       # Cream, Light Green, Warm Brown & Golden theme
├── data/gurukula-data.json
├── js/                 # Modular beginner-friendly scripts (storage, data, page modules)
└── assets/             # Custom Gurukul-inspired SVG illustrations
```

## How to Run Locally

### Option 1: Direct Browser Preview (PowerShell)
```powershell
cd c:\Users\ruthi\Downloads\ngo_update\gurukula-digital
Start-Process .\index.html
```

### Option 2: Python Local Server
```powershell
cd c:\Users\ruthi\Downloads\ngo_update\gurukula-digital
python -m http.server 5500 --bind 127.0.0.1
```
Then open `http://127.0.0.1:5500` in your browser.

### Option 3: VS Code Live Server
Open `gurukula-digital` in VS Code, install **Live Server**, right-click `index.html`, and choose **Open with Live Server**.

## Demo Credentials
- **Student Demo Login:** `aarav@gurukula.edu` / `123456` (or 1-click button on `auth.html`)
- **Guru (Teacher) Demo Login:** `acharya@gurukula.edu` / `guru123` (or 1-click button on `guru.html`)
