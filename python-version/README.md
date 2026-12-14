# Portfolio — Python Version (Flask)

This is the **Python/Flask version** of the same portfolio website built for **Ambrose Henry Chibuzo Ogu**.

The original version of this project was built using **React + Vite** (JavaScript/TypeScript). This folder contains an equivalent rebuild using **Python** with the **Flask** web framework — same content, same design, different technology stack.

---

## Why Two Versions?

The primary portfolio lives in the root of this repository and was built with React and Vite. This Python version was created to demonstrate that the same product can be built using different technology choices, and to serve as a reference for Python-based web development.

---

## Tech Stack

| Layer      | Technology                         |
|------------|------------------------------------|
| Language   | Python 3.10+                       |
| Framework  | Flask 3.x                          |
| Templating | Jinja2 (built into Flask)          |
| Styling    | Plain CSS (custom, no frameworks)  |
| Fonts      | Google Fonts — Fraunces + DM Sans  |

---

## Project Structure

```
python-version/
├── app.py               # Flask application — routes and data
├── requirements.txt     # Python dependencies
├── templates/
│   └── index.html       # Jinja2 HTML template (single-page)
├── static/
│   └── style.css        # All CSS styles
└── README.md            # This file
```

---

## How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/henry-web-stack/portfolio.git
cd portfolio/python-version
```

### 2. Create a virtual environment (recommended)

```bash
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the app

```bash
python app.py
```

### 5. Open in browser

Visit `http://127.0.0.1:5000` in your browser.

---

## Sections

- **Hero** — Name, title, tagline, and call-to-action buttons
- **About** — Personal background bridging accounting and data analytics
- **Skills** — Microsoft Excel, SQL, Python, Data Visualization (with progress bars)
- **Projects** — SaaS KPI Dashboard, Revenue Growth Analysis, Python Data Visualizations
- **Contact** — Email, LinkedIn, and GitHub links
- **Footer**

---

## Original (React) Version

The React + Vite version lives in `artifacts/portfolio/` in the root of this repository and is deployed at:

**https://henry-web-stack.github.io/My_Portfolio/**

---

*Built by Ambrose Henry Chibuzo Ogu — Junior Data Analyst & Accounting Student.*
