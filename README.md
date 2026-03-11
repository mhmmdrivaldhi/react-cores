# React Cores

This repository contains my learning progress while studying the **core fundamentals of React**.  
The project demonstrates how to build simple React components and how to use important React concepts such as **Props, useState, useEffect, and Conditional Rendering**.

The goal of this project is to understand how React manages **component-based architecture and state management**.

---

# 📚 Topics Covered

This project covers several fundamental React concepts:

- React Component Structure
- Props
- React Hooks (`useState`)
- React Hooks (`useEffect`)
- Conditional Rendering
- Component Communication
- Fetching Data
- Component Lifecycle (Mount / Unmount)

---

# 🧩 Project Structure

```
react-core
│
├── src
│   ├── assets
│   │   └── react.svg
│   │
│   ├── components
│   │   ├── Comp.jsx
│   │   ├── Counter.jsx
│   │   ├── FetchData.jsx
│   │   ├── Timer.jsx
│   │   └── UserGreeting.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

---

# ⚛️ React Concepts Implemented

## 1. Props

Props are used to pass data from a parent component to a child component.

Example:

```jsx
<Component 
  intro={{
    name: 'Rivaldhi',
    materi: 'Props'
  }}
/>
```

Props allow components to be **reusable and dynamic**.

---

# 🔁 React Hooks

## 2. useState

`useState` is used to create and manage state inside a functional component.

Example:

```jsx
const [count, setCount] = useState(0)
const [showTimer, setShowTimer] = useState(true)
```

State allows React components to **update the UI dynamically when data changes**.

Example usage:

```jsx
<button onClick={() => setShowTimer(!showTimer)}>
  {showTimer ? 'Hide' : 'Show'} Timer
</button>
```

---

## 3. useEffect

`useEffect` allows us to perform **side effects** in React components.

Common use cases include:

- Fetching data from APIs
- Updating the DOM
- Running code when the component mounts
- Cleaning up effects

Example components using `useEffect`:

```
FetchData.jsx
UserGreeting.jsx
Timer.jsx
```

---

# ⏱ Timer with Component Mount / Unmount

The **Timer component** demonstrates how React handles **component mounting and unmounting**.

The timer is displayed conditionally:

```jsx
{showTimer && (
  <>
    <Timer />
  </>
)}
```

When the button is clicked:

- The component **mounts** when shown
- The component **unmounts** when hidden

This demonstrates the **React component lifecycle behavior**.

---

# 📦 Components Overview

### Comp.jsx
Demonstrates how **Props** work in React.

### Counter.jsx
Implements **useState** to create a simple counter.

### FetchData.jsx
Demonstrates **fetching data using useEffect**.

### UserGreeting.jsx
Shows how to handle **dynamic UI updates using useEffect**.

### Timer.jsx
Demonstrates **component lifecycle with useEffect**.

---

# 🚀 Running the Project

### 1. Install dependencies

```bash
npm install
```

---

### 2. Start development server

```bash
npm run dev
```

---

### 3. Open the project in browser

```
http://localhost:5173
```

---

# 🎯 Learning Objectives

Through this project I learned:

- How React components work
- How to pass data using Props
- How to manage state using `useState`
- How to perform side effects using `useEffect`
- How React handles component mounting and unmounting
- How to structure React applications

---

# 🧰 Technologies Used

- React
- JavaScript (ES6+)
- Vite
- CSS