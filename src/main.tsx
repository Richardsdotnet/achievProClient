import './styles.css'; // Your global CSS imports
import React from 'react';
import { createRoot } from 'react-dom/client';
import vkBridge from '@vkontakte/vk-bridge';
import {
  RouterProvider,
  // Removed MemoryRouter import as it's not directly exported or needed here
} from '@vkontakte/vk-mini-apps-router';

import App from './App.tsx'; // Your main App component
import { router } from './routes.ts'; // Import your router instance

// Get the root element from the DOM
const container = document.getElementById('root');

// Ensure the root element exists before creating the root
if (container) {
  const root = createRoot(container);

  // Send VK Mini App initialization command
  // This should ideally be done once at the app's entry point.
  vkBridge.send('VKWebAppInit');

  root.render(
    <React.StrictMode>
      {/* Wrap the App with RouterProvider for VK Mini Apps Router */}
      {/* The router instance from createHashRouter already encapsulates history */}
      <RouterProvider router={router}>
        <App />
      </RouterProvider>
    </React.StrictMode>
  );
} else {
  console.error("Root element with ID 'root' was not found in the document.");
}

// Optional: Code for development tools (like eruda)
if (import.meta.env.MODE === 'development') {
  // Ensure you have a file at src/eruda.ts containing your Eruda initialization code.
  // The content you provided is perfect for this file.
  import('./eruda.ts');
}
