// src/routes.ts

import {
  createHashRouter,
  createPanel,
  createRoot,
  createView,
  RoutesConfig,
} from '@vkontakte/vk-mini-apps-router';

export const DEFAULT_ROOT = 'default_root';

export const HOME_VIEW = 'home_view';
export const ACHIEVEMENTS_VIEW = 'achievements_view'; // View for the achievements list

// Define panels within views
export const DEFAULT_PANEL = 'default_panel'; // Panel for the initial HomePage splash screen
export const APP_DASHBOARD_PANEL = 'app_dashboard_panel'; // NEW: Panel for the main AppContent dashboard
export const ACHIEVEMENTS_LIST_PANEL = 'achievements_list_panel'; // Panel for the achievements list page

export const routes = RoutesConfig.create([
  createRoot(DEFAULT_ROOT, [
    createView(HOME_VIEW, [
      createPanel(DEFAULT_PANEL, '/', []), // Initial splash screen (HomePage)
      createPanel(APP_DASHBOARD_PANEL, '/dashboard', []), // Main app content (AppContent)
    ]),
    createView(ACHIEVEMENTS_VIEW, [
      createPanel(ACHIEVEMENTS_LIST_PANEL, '/achievements', []), // Achievements list page
    ]),
  ]),
]);

export const router = createHashRouter(routes.getRoutes());
