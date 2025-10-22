# Profile Card Project (HNG13 Frontend Internship)

This project is a multi-page responsive frontend built with **pure HTML, CSS, and JavaScript** for the **HNG13 Frontend Internship**.  
It consists of three main pages — a **Profile Card**, a **Contact Page**, and an **About Me Page** — each fully accessible, semantically structured, and styled consistently to maintain a cohesive visual identity.

---

## Project Structure

```
project-root/
│
├── index.html            # Profile Card Page
├── main.css              # Profile Card styling
│
├── contact.html          # Contact Me Page
├── contact.css           # Styling for Contact Page
├── contact.js            # JavaScript validation for Contact Page
│
├── about.html            # About Me Page
├── about.css             # Styling for About Page
│
└── assets/               # (Optional) Folder for images or icons
```

---

## Overview of Each Page

### 1. Profile Card (`index.html`)
A personal profile interface displaying:
- Avatar, name, stack, and biography.
- Lists of hobbies and dislikes.
- Social media links.
- A link to the Contact Page.
- A real-time JavaScript-powered time display.

**Accessibility and semantics**
- Semantic elements (`article`, `section`, `figure`) used throughout.
- Proper `alt` text for images.
- Fully keyboard accessible.

---

### 2. Contact Us Page (`contact.html`)
A user-friendly and accessible form allowing visitors to reach out.  
It includes input validation and dynamic feedback messages.

**Fields and Validation:**
| Field | Data Test ID | Validation |
|-------|---------------|-------------|
| Full Name | `test-contact-name` | Required |
| Email | `test-contact-email` | Must be a valid email (name@example.com) |
| Subject | `test-contact-subject` | Required |
| Message | `test-contact-message` | Minimum 10 characters |
| Submit Button | `test-contact-submit` | Triggers validation |
| Success Message | `test-contact-success` | Displays on valid submission |

**Error messages**
Each error element follows the naming convention:
`test-contact-error-<field>` — e.g. `test-contact-error-email`.

**Accessibility Features**
- Each input has a `<label>` linked via `for` attribute.
- Errors are tied to inputs using `aria-describedby`.
- Fully keyboard navigable and responsive across devices.

---

### 3. About Me Page (`about.html`)
A reflective page structured with semantic sections and a consistent dark-themed design.

**Required Sections and Test IDs:**
| Section | Data Test ID |
|----------|---------------|
| Bio | `test-about-bio` |
| Goals in this Program | `test-about-goals` |
| Areas of Low Confidence | `test-about-confidence` |
| Note to Future Self | `test-about-future-note` |
| Extra Thoughts | `test-about-extra` |

**Semantic Structure**
- All content is wrapped inside `<main data-testid="test-about-page">`.
- Each section uses proper `<h2>` headings and `<p>` or `<ul>` elements.
- Uses accessible color contrast and keyboard-friendly navigation.

---

## Design Guidelines

The visual theme for all pages maintains:
- A dark translucent card on a soft purple-to-blue gradient background.
- Rounded edges (`border-radius`).
- Consistent typography using `'Lucida Sans'` family.
- Box shadows and smooth hover transitions.
- Responsive design scaling seamlessly from mobile to desktop.

---

## How to Run Locally

1. **Clone or Download** this project folder.
2. Open the folder in your code editor (e.g., VS Code).
3. Use a local development server (recommended) or open any `.html` file directly in your browser.

### Using VS Code Live Server (Recommended)
- Install the **Live Server** extension in VS Code.
- Right-click `index.html` → **Open with Live Server**.
- Your browser will automatically open `http://127.0.0.1:5500/` (or similar).

Now you can navigate between the pages:
- **Profile Card:** `/index.html`
- **Contact:** `/contact.html`
- **About Me:** `/about.html`

---

## Data Test IDs (for HNG13 Validation)

All elements follow strict `data-testid` conventions for automated testing.  
Examples include:
- `test-user-name`
- `test-contact-email`
- `test-about-goals`
- `test-contact-success`

These ensure full compliance with the **HNG13 Frontend Internship Testing Standards**.

---

## Accessibility Notes

- All pages are **fully keyboard navigable**.
- Input fields have associated `<label>`s.
- Errors use `aria-describedby` for screen readers.
- Semantic landmarks (e.g., `<main>`, `<section>`, `<article>`) enhance readability and assistive support.

---

## Technical Highlights

- **No frameworks used** — 100% pure HTML, CSS, and vanilla JS.
- Modular and reusable code structure.
- Responsive layouts via Flexbox and media queries.
- Clean typography and contrast ensuring good visual hierarchy.
- Cross-browser compatible.

---

##  Author

**Name:** James Kehinde  
**Role:** Frontend Developer (HNG13 Internship)  
**Email:** [yourname@example.com]  
**GitHub:** [https://github.com/yourusername](https://github.com/yourusername)

---

## License

This project is open-source and available for educational use under the **MIT License**.

> “Code with clarity, design with empathy, and always keep learning.” – James Kehinde
