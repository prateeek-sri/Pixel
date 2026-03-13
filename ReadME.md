# Pixel | Responsive Photo Gallery

A sleek, performance-optimized photo gallery built as part of the Celebrare Frontend Internship pre-screening assignment. This project demonstrates advanced React patterns including custom hooks, state management with reducers, and performance optimization hooks.

## 🚀 Links
- **GitHub Repository:** [https://github.com/prateeek-sri/Pixel](https://github.com/panka-coder/Pixel)

## 🛠️ Tech Stack
- **Framework:** React 18 (Vite)
- **Styling:** Tailwind CSS (Mobile-first responsive design)
- **State Management:** `useReducer` with LocalStorage persistence
- **Icons:** Custom SVG implementation (No external libraries)

## ✨ Requirements & Features
- **Custom Hook (`useFetchPhotos`):** Encapsulated API logic to manage fetching from Picsum, loading states, and error handling.
- **Advanced State:** Managed "Favorites" using `useReducer` to handle toggling logic and sync with `localStorage` for persistence across refreshes.
- **Performance Optimization:** - `useMemo`: Memoized the filtering logic to ensure smooth UI performance when searching.
  - `useCallback`: Memoized event handlers to prevent unnecessary function re-creations.
- **Responsive Layout:** - Desktop: 4 Columns
  - Tablet: 2 Columns
  - Mobile: 1 Column
- **Real-time Search:** Filter by author name instantly without page reloads or redundant API calls.

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/prateeek-sri/Pixel
   cd Pixel
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the application in your browser:**
   ```bash
   http://localhost:3000
   ```

## 📝 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for more information.   