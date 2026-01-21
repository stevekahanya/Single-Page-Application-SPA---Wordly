# Wordly - Single Page Application (SPA) Dictionary

**Wordly** is a modern, interactive dictionary application built as a Single Page Application (SPA). It allows users to search for words, view definitions, synonyms, and parts of speech, and listen to audio pronunciations without ever refreshing the page.

## 📖 Project Overview

This project was built to demonstrate proficiency in core web development technologies, focusing on:
* **Asynchronous JavaScript:** Interacting with public APIs using `async/await` and the `fetch` API.
* **DOM Manipulation:** Dynamically updating the HTML content based on user input.
* **SPA Architecture:** Preventing default form submissions to create a seamless user experience.
* **Responsive Design:** Using CSS to create a layout that works on different screen sizes.

## ✨ Features

* **Instant Search:** Users can input a word to retrieve real-time data.
* **Comprehensive Definitions:** Displays phonetics, part of speech (noun, verb, etc.), definitions, and example sentences.
* **Audio Pronunciation:** Integrated audio player to hear how the word is pronounced (when available).
* **Synonyms:** Displays a list of synonyms if provided by the API.
* **Error Handling:** Gracefully handles invalid words or spelling errors with user-friendly error messages.
* **Dynamic Styling:** The interface updates automatically based on the results found.

## 🛠️ Technologies Used

* **HTML5:** Semantic structure with accessible attributes (`aria-labels`).
* **CSS3:** Custom styling using CSS Variables, Flexbox, and responsive media queries.
* **JavaScript (ES6+):** Logic for API communication and DOM updates.
* **API:** [Free Dictionary API](https://dictionaryapi.dev/) - A public API for word data.

## 🚀 How to Run the Project

Since this project relies on static files (HTML/CSS/JS), you do not need a backend server to run it.

1.  **Download the files:** Ensure you have `index.html`, `style.css`, and `script.js` in the same folder.
2.  **Open `index.html`:**
    * **Option A:** Double-click the file to open it in your default web browser.
    * **Option B (Recommended):** If using VS Code, right-click the file and select "Open with Live Server" to avoid any local CORS issues (though usually not an issue with this specific API).

## 📂 Project Structure

```text
/Wordly-SPA
│
├── index.html      # Main structure and semantic markup
├── style.css       # Visual styling, layout, and responsiveness
├── script.js       # API fetch logic, event listeners, and DOM manipulation
└── README.md       # Project documentation
