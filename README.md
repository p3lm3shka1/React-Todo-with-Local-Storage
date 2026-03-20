# Frontend Mentor - Todo app solution

This is a solution to the [Todo app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/todo-app-Su1_KokOW). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 
Сhallenge built with **React + SCSS**, featuring **dark/light theme switching**, todo filtering, and `localStorage` persistence.

## Overview

This Todo app includes:

- Add new todos
- Toggle todo status (active/completed)
- Delete todos
- Clear completed todos
- Filter todos by:
  - All
  - Active
  - Completed
- Theme switch:
  - Light / Dark
  - Theme switch also updates:
    - background image (`bg-desktop-*`, `bg-mobile-*`)
    - theme icon (`icon-moon`, `icon-sun`)
- Data persistence using `localStorage`:
  - todos
  - selected theme
  - selected filter

---

## Tech Stack

- **React (Vite)**
- **SCSS (Sass)**
- **JavaScript (ES6+)**
- **localStorage API**

---

## Project Structure

```text
todo-app-main/
├─ public/
├─ src/
│  ├─ components/
│  │  ├─ hook/
│  │  │  └─ useLocalStorage.jsx
│  │  ├─ Attribution.jsx
│  │  ├─ Filters.jsx
│  │  ├─ ThemeToggle.jsx
│  │  ├─ TodoApp.jsx
│  │  ├─ TodoInput.jsx
│  │  └─ TodoList.jsx
│  ├─ images/
│  │  ├─ bg-desktop-dark.jpg
│  │  ├─ bg-desktop-light.jpg
│  │  ├─ bg-mobile-dark.jpg
│  │  ├─ bg-mobile-light.jpg
│  │  ├─ icon-check.svg
│  │  ├─ icon-cross.svg
│  │  ├─ icon-moon.svg
│  │  └─ icon-sun.svg
│  ├─ styles/
│  │  ├─ _variables.scss
│  │  ├─ _globals.scss
│  │  ├─ _theme.scss
│  │  ├─ _layout.scss
│  │  ├─ _todo.scss
│  │  └─ _mobile.scss
│  ├─ App.jsx
│  └─ main.jsx
├─ index.html
├─ package.json
└─ vite.config.js
```

---

## Styling & Theming

### Approach

This project uses a hybrid styling setup:

- **SCSS variables/maps** for design tokens
- **CSS custom properties** for runtime theme switching

Theme definitions are stored in `_variables.scss` (`$themes` map), including:

- `bg-page`
- `bg-card`
- `text-primary`
- `text-muted`
- `border-color`
- `accent`
- `hero-bg-desktop`
- `hero-bg-mobile`

Then `_theme.scss` maps these values into CSS variables, reducing duplication and making themes easier to scale.

---

## App Logic

Main state in `TodoApp.jsx`:

- `todos` — todo items array
- `filter` — current filter (`all | active | completed`)
- `theme` — current theme (`dark | light`)

Main actions:

- `addTodo(text)`
- `toggleTodo(id)`
- `deleteTodo(id)`
- `clearCompleted()`
- `toggleTheme()`

Derived values:

- `filteredTodos`
- `itemsLeft`

---

## localStorage

A custom hook `useLocalStorage` is used to:

- read initial value from `localStorage`
- sync state updates back to `localStorage`

Used for:

- `todos`
- `filter`
- `theme`

---

## Responsive Behavior

Mobile-specific styles are isolated in `_mobile.scss`.

Mobile behavior includes:

- separate hero background per theme:
  - `bg-mobile-dark.jpg`
  - `bg-mobile-light.jpg`
- filters rendered as a separate card under the todo list
- adjusted spacing and element sizing for 375px layouts

---

## Author

- GitHub: [p3lm3shka1](https://github.com/p3lm3shka1)
- Frontend Mentor [p3lm3shka1](https://www.frontendmentor.io/profile/p3lm3shka1)
