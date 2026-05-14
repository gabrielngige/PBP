# Meridian — Personal Blog

A clean, editorial personal blog built with **React + Vite**. Components are prop-driven and fully tested with **Jest** and **React Testing Library**.

---

## Component Tree

```
App
├── Header          — blog title banner
├── ArticleList     — main feed of posts
│   └── Article     — single post preview card
└── About           — sticky author / logo sidebar
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Install and run

```bash
# 1. Clone the repo
git clone https://github.com/gabrielngige/blog-Site.git
cd personal-blog

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open http://localhost:5173 in your browser.

### Build for production

```bash
npm run build       # outputs to /dist
npm run preview     # preview the production build locally
```

---

## Running Tests

```bash
npm test
```

The test suite covers all four components plus a full integration test for App:

| Suite             | Tests |
|-------------------|-------|
| Header            | 2     |
| About             | 3     |
| Article           | 3     |
| ArticleList       | 3     |
| App (integration) | 6     |
| **Total**         | **17**|
 
---

## Project Structure

All blog data lives at the top of `src/App.jsx`. 

```
BLOG-POST/
├── src/
│   ├── App.jsx                     Root component + data
│   ├── App.css                     Design tokens + global layout
│   ├── components/
│   │   ├── Header.jsx / .css       Blog title banner
│   │   ├── About.jsx  / .css       Author sidebar
│   │   ├── ArticleList.jsx / .css  Post feed wrapper
│   │   └── Article.jsx / .css      Single post card
│   └── App.test.jsx                Jest test suite (17 tests)
├── __mocks__/
│   └── styleMock.js                CSS mock for Jest
├── babel.config.cjs                Babel preset for Jest
└── jest.config.js                  Jest configuration
```

---

## Design

Editorial / literary aesthetic:
- Playfair Display — headings
- Lora — body text
- JetBrains Mono — labels and metadata
- Warm parchment background with crimson accents

---

## Screenshots

![image of blog post](<Screenshot from 2026-05-14 10-49-20.png>)

---

## Tech Stack

| Tool                    | Purpose           |
|-------------------------|-------------------|
| React 18                | UI framework      |
| Vite                    | Dev server        |
| Jest                    | Test runner       |
| React Testing Library   | Component testing |
| Google Fonts            | Typography        |
