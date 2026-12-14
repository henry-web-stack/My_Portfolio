from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def index():
    projects = [
        {
            "title": "SaaS KPI Dashboard",
            "category": "Excel & Financial Modeling",
            "description": (
                "Built a comprehensive business SaaS KPI system to calculate Monthly Recurring Revenue (MRR), "
                "Annual Recurring Revenue (ARR), and Accounts Receivable from raw transactional data. "
                "Provided a clean executive summary view for stakeholders."
            ),
            "tags": ["Microsoft Excel", "Financial Modeling", "Dashboards"],
            "github_url": "https://github.com/henry-web-stack",
        },
        {
            "title": "Revenue Growth Analysis",
            "category": "SQL & Strategy",
            "description": (
                "Analyzed historical business data using the 6-step data analysis framework "
                "(Ask, Prepare, Process, Analyze, Share, Act) to identify hidden seasonal opportunities "
                "and segments for revenue growth."
            ),
            "tags": ["SQL", "Data Analytics Framework", "Strategy"],
            "github_url": "https://github.com/henry-web-stack",
        },
        {
            "title": "Python Data Visualizations",
            "category": "Python & Storytelling",
            "description": (
                "Created compelling, publication-quality charts and graphs in Python to communicate complex "
                "analytical findings clearly to non-technical stakeholders, replacing static spreadsheets "
                "with dynamic visual insights."
            ),
            "tags": ["Python", "Pandas", "Matplotlib / Seaborn"],
            "github_url": "https://github.com/henry-web-stack",
        },
    ]

    skills = [
        {
            "name": "Microsoft Excel",
            "description": "VLOOKUPs, pivot tables, financial modeling, and complex macros. It's where raw data gets its first shape.",
            "level": 95,
        },
        {
            "name": "SQL",
            "description": "Writing complex, performant queries to extract precisely what's needed. CTEs, window functions, and clean aggregations.",
            "level": 85,
        },
        {
            "name": "Python",
            "description": "Pandas for data wrangling, Matplotlib and Seaborn for compelling visual storytelling that goes beyond basic charts.",
            "level": 80,
        },
        {
            "name": "Data Visualization",
            "description": "Translating complex datasets into intuitive dashboards that non-technical stakeholders can use immediately.",
            "level": 90,
        },
    ]

    return render_template("index.html", projects=projects, skills=skills)


if __name__ == "__main__":
    app.run(debug=True)
