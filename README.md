
# 📘 README.md — ContentStudio (AI Content Generator)

## 📌 Project Title

**ContentStudio — AI Creative Partner for Digital Content**

---

## ✅ Project Overview

**ContentStudio** is a modern web-based application that helps users create and improve digital content using AI-inspired tools.
It provides multiple features such as:

* Blog Draft Writer
* Text Summarizer
* Instagram Caption Generator
* Social Media Strategy Planner

This project focuses on improving the content creation experience for creators, students, and marketers.

---

## 🎯 Features

### ✍️ Blog Writer

Generate blog ideas or drafts based on a topic.

### 📝 Summarizer

Convert long text into short summaries quickly.

### #️⃣ Caption Generator

Create social media captions with hashtags.

### 📅 Strategy Planner

Suggest posting schedules and strategies for different platforms.

### 🌗 Light/Dark Mode

Includes a theme toggle with user preference saved in browser storage.

---

## 🖥️ Technologies Used

| Technology           | Purpose                             |
| -------------------- | ----------------------------------- |
| HTML5                | Structure of the application        |
| CSS3                 | Styling + Light/Dark Theme UI       |
| JavaScript           | Logic, API Requests, Dynamic Output |
| FontAwesome          | Icons                               |
| Google Fonts (Inter) | Modern typography                   |

---

## 📂 Project Structure

```
ContentStudio/
│
├── index.html        # Main frontend file
├── README.md         # Project documentation
```

---

## ⚙️ How It Works

The frontend interface takes user input and sends a POST request to the backend server:

| Feature           | API Endpoint     |
| ----------------- | ---------------- |
| Blog Draft        | `/api/create`    |
| Summarize Text    | `/api/summarize` |
| Caption Generator | `/api/caption`   |
| Planner           | `/api/plan`      |

Example fetch call:

```js
fetch("http://localhost:3000/api/caption", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic: "Coffee at sunrise" })
});
```

The response is displayed dynamically inside the output card.

---

## 🚀 How to Run the Project

### ✅ Step 1: Download or Copy Code

Save the project as:

```
index.html
```

### ✅ Step 2: Open in Browser

Simply double-click `index.html` or open it using VS Code Live Server.

---

## 🛠 Backend Requirement (Optional)

This frontend expects a backend running at:

```
http://localhost:3000
```

With API routes:

* `/api/create`
* `/api/summarize`
* `/api/caption`
* `/api/plan`

You can connect it with Node.js, Python, or any AI-based API.

---

## 📌 Future Enhancements

✅ Real AI integration (Gemini / HuggingFace / Groq)
✅ User login + saved content
✅ Download content feature
✅ Engagement analytics
✅ Full dashboard system

---

## 👨‍💻 Developed By

**Tushar**
Student Project — AI for Media, Content & Digital Experiences

---

## 📄 License

This project is for educational use only.

---


