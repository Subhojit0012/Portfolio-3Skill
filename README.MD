# Daniel Brooks Portfolio Website

A responsive, static portfolio website for an independent digital designer. The project includes a landing page, a selected-work gallery, and a contact page with a visual inquiry form.

## Pages

| Page | File | Purpose |
| --- | --- | --- |
| Home | `index.html` | Designer introduction, about section, skills, experience, selected projects, services, pricing, FAQ, and contact call-to-action |
| Projects | `Project.html` | Detailed case-study-style presentation for Northstar, Form & Field, Goodkind, and Atelier June |
| Contact | `Contact.html` | Contact details and a project inquiry form layout |

## Features

- Responsive desktop, tablet, and mobile layouts
- Sticky navigation with a mobile menu
- Scroll-triggered reveal animations using `IntersectionObserver`
- Automatically updated copyright year
- Responsive project, service, pricing, FAQ, and contact sections
- Native HTML `details`/`summary` FAQ accordion
- Tailwind CSS browser CDN utilities and custom CSS
- Font Awesome icons loaded from a CDN
- Anchor navigation and project deep links
- Reduced-motion support

## Technology

- HTML5
- CSS3
- Vanilla JavaScript
- Tailwind CSS browser build loaded from jsDelivr
- Font Awesome 6.7.2 loaded from cdnjs

This project does not require Node.js, npm, or a build step.

## Project Structure

```text
project-2/
├── index.html
├── Project.html
├── Contact.html
├── script.js
├── css/
│   └── style.css
└── public/
    └── images/
```

- `index.html` - Main portfolio page
- `Project.html` - Project showcase page
- `Contact.html` - Contact and inquiry page
- `script.js` - Mobile navigation, reveal animations, timeline activation, and year updates
- `css/style.css` - Complete custom design system and responsive styles
- `public/images/` - Project, portfolio, and interface images

## Run Locally

Because the pages use relative asset paths, run the project through a local web server rather than opening an HTML file directly.

### Option 1: VS Code Live Server

1. Open the `project-2` folder in VS Code.
2. Install the Live Server extension if it is not already installed.
3. Open `index.html`.
4. Select **Go Live** from the VS Code status bar.

### Option 2: Python

From the `project-2` folder:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000/`.

### Option 3: Node.js without installing dependencies

If `npx` is available:

```powershell
npx serve .
```

Follow the local URL displayed by the server.

## Navigation and Section Links

The home page uses in-page anchors:

- `#home`
- `#about`
- `#projects`
- `#services`
- `#faq`

The project page supports deep links to:

- `#northstar`
- `#formandfield`
- `#goodkind`
- `#atelier`

## Customization

### Change Page Content

Update text, links, services, project cards, and portfolio details directly in `index.html`, `Project.html`, and `Contact.html`.

### Change Styles

Edit `css/style.css`. The file begins with reusable variables for colors, fonts, and common design tokens:

```css
:root {
  --ink: #171816;
  --muted: #70716d;
  --paper: #fff;
  --soft: #f3f3f0;
  --line: #e4e4df;
  --green: #6bab62;
}
```

### Change Images

Place images in `public/images/` and update their paths in the HTML. Existing project images include:

- `download1.webp`
- `download2.webp`
- `download3.webp`
- `download4.webp`

Use descriptive alternative text for every meaningful image.

### Update Contact Information

The contact address is currently a placeholder in `Contact.html`:

```html
<strong>your@email.com</strong>
```

Replace this value and review all form copy before publishing.

## Contact Form Behavior

The inquiry form is currently visual-only. Its submit button is a `type="button"` control and does not send or store submissions. To make it functional, connect it to a form service or add a backend endpoint, then:

1. Change the submit button to `type="submit"`.
2. Add a form `action` or submit handler.
3. Add client-side validation.
4. Display success and error states.
5. Use server-side validation and spam protection.

## Accessibility Notes

The project includes semantic navigation, labeled form fields, image alternative text, keyboard-friendly native accordion controls, and a reduced-motion media query.

Before deployment, also verify:

- Color contrast
- Keyboard focus indicators
- Form error feedback
- Mobile menu behavior
- Screen-reader announcement behavior

## Browser Requirements

The site is designed for modern browsers that support:

- CSS Grid and Flexbox
- `IntersectionObserver`
- Native `details` and `summary`
- `backdrop-filter`

Internet access is required for the Tailwind browser CDN and Font Awesome CDN unless those dependencies are downloaded and self-hosted.