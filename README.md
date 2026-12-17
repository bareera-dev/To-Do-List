# 📝 TO DO List Web Application

A clean, responsive task management web application featuring a modern purple-to-pink gradient interface and full **CRUD** (Create, Read, Update, Delete) functionality.

---

## 📸 Application Preview

![TO DO List App Screenshot](./to-do-list.png)

---

## ✨ Key Features & User Experience

### 🎨 Visual Design & UI Architecture
* **Modern Gradient Backdrop:** Full-viewport diagonal linear gradient blending indigo-violet (`#5B4BC4`) into warm rose-pink (`#E57399`) for a vibrant yet distraction-free workspace.
* **Card-Based Task Hierarchy:** High-contrast light-gray cards (`#F4F4F6`) with soft rounded corners ensure high readability against the colorful background.
* **Consistent Typography:** Clean sans-serif typography with clear visual hierarchy—bold centered `TO DO List` header, muted input placeholder (`Enter a task`), and crisp dark task labels (*Breakfast*, *Lunch*, *Dinner*).
* **Distinct Action Controls:** Dedicated royal-indigo action buttons (`#5850EC`) on the right side of every task row keep editing and deletion controls aligned and easy to scan.

### ⚙️ Core CRUD Operations

| Operation | UI Trigger | Description |
| :--- | :--- | :--- |
| **Create** | `Enter a task` field + **Add Task** button | Accepts user text input and dynamically appends a new task card to the active list. |
| **Read** | Vertical Task Feed | Displays all current tasks in a structured, single-column stack. |
| **Update** | **Edit** button | Lets users modify an existing task's text without deleting and recreating it. |
| **Delete** | **Delete** button | Instantly removes the selected task card from the list. |

### ♿ Accessibility & Usability Highlights
* **High Contrast Ratios:** Dark text (`#1A1A1A`) on light cards (`#F4F4F6`) and white text (`#FFFFFF`) on indigo buttons (`#5850EC`) provide strong legibility.
* **Clear Interactive Affordances:** Distinct button shapes, padding, and color contrast differentiate primary task controls (**Edit** / **Delete**) from the secondary **Add Task** trigger.
* **Single-Column Layout:** Centered container structure scales cleanly across desktop and mobile viewports without horizontal scrolling.

---

## 📂 Project Structure

```text
todo-list-app/
├── to-do-list.png         # Application preview screenshot
├── index.html             # Main application markup
├── style.css              # Gradient background, card layout & button styling
├── script.js              # Task creation, editing, and deletion logic
└── README.md              # Project documentation
```

---

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Navigate to the project folder:**
   ```bash
   cd your-repo-name
   ```
3. **Run the application:**
   Open `index.html` directly in your browser (or launch with Live Server in VS Code).
