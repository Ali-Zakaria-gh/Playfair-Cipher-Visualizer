# Playfair Cipher Visualizer

**Live Demo:** [https://ali-zakaria-gh.github.io/Playfair-Cipher-Visualizer/](https://ali-zakaria-gh.github.io/Playfair-Cipher-Visualizer/)

An interactive, browser-based **Playfair Cipher Visualizer** built with pure HTML5, CSS3, and Vanilla JavaScript. Designed for Computer Security / Cryptography students and enthusiasts to explore how the classic 5×5 Playfair matrix transforms plaintext digraphs step by step.

---

## Screenshots

### Encryption Demo (`Key: MONARCHY`, `Plaintext: INSTRUMENTS`)
![Playfair Cipher Encryption Demo](docs/screenshots/encryption-demo.png)

### Default Matrix Interface
![Playfair Cipher Visualizer Interface](docs/screenshots/visualizer.png)

---

## Features

- **Live 5×5 Key Matrix:** Dynamically generates and highlights the 5×5 Playfair grid (`I/J` combined) in real time as you type a keyword.
- **Animated Step-by-Step Encryption & Decryption:** Visually highlights each active digraph pair on the matrix and logs the exact Playfair rule applied (*Same Row shift*, *Same Column shift*, or *Rectangle swap*).
- **Encryption & Decryption Modes:** Clean tabbed interface to switch smoothly between encrypting plaintext and decrypting ciphertext.
- **One-Click Copy & Reset:** Copy the resulting ciphertext/plaintext to clipboard or reset the workspace instantly.
- **Zero Dependencies:** 100% static client-side HTML/CSS/JS — runs in any modern browser and deploys effortlessly to GitHub Pages.

---

## Tech Stack

- **Markup & Styling:** HTML5, CSS3 (Neon Cyber-Security dark theme, Inter & Outfit fonts)
- **Logic:** Vanilla JavaScript (`script.js`)

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd Playfair-Cipher-Visualizer
   ```
2. Open `index.html` directly in your web browser.

---

## Live Demo via GitHub Pages

1. Go to repository **Settings** → **Pages**.
2. Under **Build and deployment**, select **Deploy from a branch** → `main` / `/ (root)` and click **Save**.

---

## Project Structure

```text
Playfair-Cipher-Visualizer/
├── index.html                          # Main UI layout (5x5 grid, controls, log)
├── style.css                           # Cyber-security dark theme & animations
├── script.js                           # Playfair matrix generator, cipher engine & step logger
├── docs/
│   └── screenshots/
│       ├── encryption-demo.png         # Live encryption preview
│       └── visualizer.png              # Default interface preview
└── README.md                           # Documentation
```
