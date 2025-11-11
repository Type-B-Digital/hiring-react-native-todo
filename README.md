🧭 Tasked – React Native To-Do App
📝 Summary of Implementation

This project implements a minimalist and optimized task management mobile app built with React Native CLI.
The app allows users to add, edit, complete, and delete tasks with smooth animations and local data persistence.

Demo ios: https://www.youtube.com/shorts/b8BZD-U3R1U
Demo android: https://www.youtube.com/shorts/MJz2FEbj1FM

✨ Core Features

➕ Add new tasks with an expanding multiline input

✏️ Edit and delete tasks

✅ Toggle completion (completed tasks move to the bottom)

💾 Persistent storage using AsyncStorage

⚡ Real-time UI updates powered by Zustand

🎨 Custom typography (Poppins)

🎞️ Reanimated animations (swipe to delete, floating button, backdrop fade, splash screen)

⚙️ Rationale for Local Storage Method

The app uses AsyncStorage via @react-native-async-storage/async-storage to persist todos locally.

Why AsyncStorage?

🔹 Lightweight and native to React Native

🔹 Asynchronous and non-blocking

🔹 Ideal for small data sets (e.g., task lists)

🔹 Integrates perfectly with Zustand’s persist middleware

🔹 Requires no additional database setup (like SQLite / Realm)

Result: Todos remain saved even after app reloads or restarts, ensuring a seamless offline experience.

🧠 Rationale for Global State Management

The app uses Zustand for global state management.

Why Zustand?

⚡ Lightweight & performant – updates only affected components

🧩 Simple hook API – create() and useStore() are minimal and clean

🔄 Persistent – integrated persist middleware with AsyncStorage

🧠 Predictable – clear separation between logic (store) and UI (components)

💡 Scalable – supports adding more UI / domain states easily

Store Structure:

{
  todos: [],               // array of tasks
  addTodo: (text) => {},   // add task
  deleteTodo: (id) => {},  // delete task
  editTodo: (id, text) => {},
  toggleTodo: (id) => {},  // mark completed
  clearTodos: () => {},
  isAdd: false,             // controls input visibility
  setAdd: (state) => {},    // toggle add mode
}

⚡ Optimization Techniques
Technique	Purpose
React.memo	Prevents unnecessary re-renders
useCallback / useMemo	Memoizes handlers and derived data
Zustand selective re-renders	Only subscribed components update
FlatList virtualization	Efficient list rendering
Reanimated (native-thread animations)	Smooth 60 FPS transitions
AsyncStorage persistence	Saves and hydrates state instantly
Lazy conditional rendering	Mounts components only when needed
🧩 Project Architecture
src/
 ├── components/
 │    ├── header.js
 │    ├── task.js
 │    ├── input-task.js
 │    ├── add-button.js
 │    └── backdrop.js
 ├── screens/
 │    └── home.js
 ├── store/
 │    └── store.js
 ├── theme/
 │    ├── colors.js
 │    ├── fonts.js
 │    └── theme-context.js
 └── hooks/
      └── useKeyboard.js


This structure keeps the app modular, scalable, and easy to maintain.

🚀 Outcome

✨ Modern, clean UI with teal-themed branding

🔁 Instant state synchronization using Zustand

🎞️ Native-smooth animations via Reanimated

📱 Cross-platform (iOS + Android)

💾 Persistent offline experience

✅ Summary Table
Category	Choice	Rationale
Framework	React Native CLI	Direct native control, flexibility
State Management	Zustand	Lightweight, persistent, predictable
Storage	AsyncStorage	Offline persistence, small footprint
Animations	React Native Reanimated	Smooth 60 FPS motion
Optimization	Memoization + selective re-renders	Efficient performance
🧾 PR Checklist

 Implemented local persistence with AsyncStorage

 Integrated Zustand for global state

 Optimized FlatList performance

 Added animations for add button, swipe delete, and splash

 Verified app on Android + iOS

 Ensured all tasks persist across reloads
