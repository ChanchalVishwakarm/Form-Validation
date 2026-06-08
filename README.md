# Neon Retro Interactive Contact Form 🕹️💡

A highly interactive, visually striking contact form featuring a Synthwave/Cyberpunk neon aesthetic. This project demonstrates advanced DOM manipulation, CSS state transitions, and strict, industry-standard client-side validation without relying on external libraries.

## 🌟 Features

* **Interactive "System Online" Toggle:** The form is hidden in the shadows until the user clicks the neon floor lamp. This interaction toggles a global CSS class, triggering a smooth, cinematic reveal of the UI and illuminating the background.
* **Synthwave UI Design:** Utilizes CSS variables, complex background gradients, glowing box-shadows, and `mix-blend-mode` to seamlessly integrate a realistic neon lamp image into the dark DOM environment.
* **Industry-Standard Validation:** Bypasses default HTML5 browser popups using the `novalidate` attribute in favor of custom, highly controllable JavaScript feedback.
    * **Strict Regex:** Sanitizes inputs to prevent special character injection in the name field and enforces strict `user@domain.com` syntax for emails.
    * **Real-time & Submit Checks:** Validates input continuously as the user types (improving UX) and acts as an absolute gatekeeper upon form submission.
* **Fully Responsive:** The side-by-side layout elegantly stacks into a vertical column on mobile devices, rotating the lamp asset for optimal screen real estate.

## 🛠️ Tech Stack

* **HTML5:** Semantic structure and accessible input labeling.
* **CSS3:** Custom properties (variables), Flexbox layout, keyframe animations, and advanced filter/blend modes.
* **Vanilla JavaScript (ES6+):** Event listeners, DOM traversal, and Regular Expression (Regex) validation logic.

## 📂 File Structure

```text
/neon-contact-form
│
├── index.html      # The core markup and side-by-side layout structure.
├── style.css       # The styling, neon effects, and layout logic.
└── script.js       # The interactive toggle and form validation engine.