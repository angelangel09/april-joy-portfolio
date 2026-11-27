# April Joy R. Coming — Personal Portfolio

A modern, feminine, editorial personal portfolio website for **April Joy R. Coming** (UI/UX Design Enthusiast & BS Computer Science student at Palawan State University - Rizal Campus), designed with an **Apple iOS 27-inspired Liquid Glass** aesthetic and powered by **Django 5.0.4**.

---

## Visual Identity

| Role | Color | Hex |
| --- | --- | --- |
| Primary Canvas | Warm Ivory | `#FFF5E6` |
| Feminine Accent | Rose-Bud Pink | `#F3B6C8` |
| Ambient Highlight | Mixed Lavender | `#C9B2E8` |
| Specular Glass Rim | White | `#FFFFFF` |
| Editorial Typography | Deep Plum | `#352044` |

- **Typography:** Poppins (Google Fonts)
- **Design Language:** Translucent frosted-glass panels (`backdrop-filter`), floating capsule navigation with animated active indicator, asymmetrical editorial layouts, overlapping image frames, cursor-responsive specular lighting, scroll-triggered reveals, and full `prefers-reduced-motion` accessibility support.

---

## Tech Stack

- **Backend:** Python 3.10+ & Django 5.0.4
- **Database:** SQLite3 (`db.sqlite3`)
- **Frontend:** Semantic HTML5, CSS3 (Liquid Glass design system), Vanilla JavaScript

---

## Project Structure

```text
april-joy-portfolio/
├── config/
│   ├── settings.py          # Django 5.0.4 configuration
│   ├── urls.py              # Root URL routing
│   └── wsgi.py / asgi.py
├── portfolio/
│   ├── admin.py             # ContactMessage admin registration
│   ├── forms.py             # Validated Django ContactForm
│   ├── models.py            # ContactMessage SQLite model
│   ├── tests.py             # Unit tests for views & contact form
│   ├── urls.py              # Portfolio app URLs
│   ├── views.py             # Page rendering + standard & AJAX form processing
│   ├── static/portfolio/
│   │   ├── css/style.css    # Liquid Glass design system & responsive layouts
│   │   ├── js/main.js       # Scroll spy, animations, parallax, AJAX form
│   │   └── images/          # Replaceable portrait & editorial hobby photos
│   └── templates/portfolio/
│       └── index.html       # Full editorial portfolio template
├── manage.py
├── requirements.txt
└── README.md
```

---

## Setup & Installation Instructions

### 1. Navigate to the Project Directory

```bash
cd /Users/acemarkalbao/.gemini/antigravity/scratch/april-joy-portfolio
```

### 2. Create and Activate a Virtual Environment (Python 3.10+)

```bash
python3.12 -m venv .venv
source .venv/bin/activate
```

*(On Windows PowerShell: `.venv\Scripts\Activate.ps1`)*

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Run Database Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 5. Create an Administrator Account

To view and manage submitted contact messages in the Django Admin panel (`/admin/`):

```bash
python manage.py createsuperuser
```

Follow the prompts to choose a username, email address, and password.

### 6. Start the Local Development Server

```bash
python manage.py runserver
```

Open your browser and visit:
- **Portfolio Website:** `http://127.0.0.1:8000/`
- **Django Admin Panel:** `http://127.0.0.1:8000/admin/`

---

## Running Tests

Verify the views, form validation, and SQLite contact message persistence:

```bash
python manage.py test
```

---

## Replacing Images

All visual assets are stored in `portfolio/static/portfolio/images/` and can be replaced directly by keeping the same filenames:

- `april-portrait.jpg` — Hero & About Me personal portrait
- `hobby-baking.jpg` — Baking editorial gallery feature
- `hobby-photography.jpg` — Photography editorial gallery feature
- `hobby-journaling.jpg` — Journaling editorial gallery feature
- `ui-workspace.jpg` — Introduction & Project Overview editorial image
