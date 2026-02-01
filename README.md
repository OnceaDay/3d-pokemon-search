# Pokémon Search (React + useEffect)

## Overview

This project is a **React-based Pokémon search application** built to practice and demonstrate the correct use of:

- `useState` for controlled UI and application state
- `useEffect` for side effects and data fetching
- API-driven UI (PokéAPI)
- Proper **state ownership and component responsibility**

The app allows users to:
- Search for Pokémon using a dropdown-enabled search bar
- Fetch live Pokémon data from the PokéAPI
- Display sprites and dynamically fetched descriptions
- Toggle between different Pokémon searches without UI lockups or stale state

---

## Project Objectives

The primary goals of this project were to:

1. **Fetch external data using `useEffect`**
2. Build a **controlled search input** with dropdown suggestions
3. Avoid hardcoded Pokémon data (everything is API-driven)
4. Separate concerns between:
   - Input / interaction logic
   - Data fetching logic
   - Presentation components
5. Resolve a real-world React bug involving **state coupling** and dropdown refresh behavior

---

## Tech Stack

- **React (Vite)**
- **JavaScript (ES6+)**
- **PokéAPI**
- CSS (custom styling)

---

## Application Architecture

```
src/
├── components/
│   ├── PokemonSearch.jsx     // Controlled search input + dropdown
│   ├── PokemonCard.jsx       // Pokémon display card
│   ├── PokemonLoader.jsx     // Loading indicator
│   └── PokemonError.jsx      // Error display
│
├── App.jsx                   // State owner + data fetching
└── main.jsx
```

### Component Responsibilities

- **App.jsx**
  - Owns all shared state
  - Fetches Pokémon list and Pokémon data
  - Coordinates search, loading, and error handling

- **PokemonSearch.jsx**
  - Controlled input component
  - Displays dropdown suggestions
  - Emits cleaned search values to the parent

- **PokemonCard.jsx**
  - Pure presentation component
  - Renders Pokémon image and description

---

## Development Path (How the Project Was Built)

### 1. Initial Setup

- Created a new React project using Vite
- Confirmed base rendering and component structure

---

### 2. Pokémon List Fetch (Dropdown Data)

- Used `useEffect` in `App.jsx` to fetch the first 151 Pokémon:
  ```
  https://pokeapi.co/api/v2/pokemon?limit=151
  ```
- Mapped API results into dropdown-friendly option objects
- Stored the list in React state

---

### 3. Search Input Implementation

- Implemented a `<datalist>`-based search input
- Initially encountered a bug where the dropdown stopped refreshing after a search

**Root Cause Identified:**
- A single piece of state was being used for both:
  - controlling the input UI
  - triggering the Pokémon fetch

This caused the dropdown to remain filtered to the last searched Pokémon

---

### 4. State Refactor (Critical Fix)

To fix the issue, state responsibilities were split:

- `inputValue` → controls what the user types/selects
- `query` → controls when data is fetched

This ensured:
- The dropdown always shows the full Pokémon list
- Searches are explicit and predictable

---

### 5. Controlled Component Pattern

- Refactored `PokemonSearch.jsx` to be fully controlled by `App.jsx`
- Removed internal state from the child component
- Passed:
  - `value`
  - `onChange`
  - `onSubmit`

This aligned the project with **real-world React best practices**

---

### 6. Pokémon Data + Description Fetching

- Used `useEffect` to fetch Pokémon data when `query` changes
- Pulled:
  - Core Pokémon data (`/pokemon/{name}`)
  - Species data for descriptions (`/pokemon-species/{name}`)
- Cleaned and normalized API text output

---

### 7. UX Enhancements

- Cleared the search input after each successful search
- Added loading and error states
- Prevented empty searches
- Ensured UI never blocks or overlays content

---

## Key React Concepts Demonstrated

- `useEffect` dependency arrays
- Controlled vs uncontrolled components
- State ownership and lifting state up
- Avoiding derived-state bugs
- API-driven UI design

---

## How to Run the Project

```bash
npm install
npm run dev
```

Then open:
```
http://localhost:5173
```

---

## Future Enhancements

- Add Pokémon type badges
- Add abilities and stats display
- Keyboard-only navigation improvements
- Debounced search
- Pagination or generation filters

---

## Final Notes

This project intentionally surfaced and resolved a **non-trivial React state bug**.
The final solution reflects production-grade React patterns rather than shortcuts,
and serves as a strong reference for future data-fetching and form-driven applications.

