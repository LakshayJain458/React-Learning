# 🚀 Browser Code Editor

A modern, browser-based code editor built with **React**, **Chakra UI**, and **Monaco Editor**, featuring dynamic language selection and code execution via the **Piston API**.

---

## ✨ Features

* 🌟 Monaco code editor with dark theme
* 🌟 Language selector with versions (JavaScript, Python, C++, Java, PHP, etc.)
* 🌟 Live code execution powered by [Piston API](https://emkc.org/api/v2/piston)
* 🌟 Responsive UI with Chakra components
* 🌟 Syntax-highlighted output and error display

---

## 🛠 Tech Stack

* React
* Chakra UI
* @monaco-editor/react
* Axios (for API calls)
* Piston API (for code execution)

---

## 🚀 Run locally

```bash
npm install
npm start
```

Then open: [http://localhost:3000](http://localhost:3000)

---

## 📂 Project structure (main parts)

```
/components
  └── CodeEditor.jsx
  └── Lang_Selector.jsx
  └── Code_Output.jsx
/API
/App
/Languages
/main
```

---

## 📌 Note

👉 The app uses Piston's **public API** (rate limited to 5 req/sec).
👉 For heavy usage, consider [self-hosting Piston](https://github.com/engineer-man/piston).

---

## 🙌 Final words
"Happy coding! Feel free to fork and extend the editor your way."

