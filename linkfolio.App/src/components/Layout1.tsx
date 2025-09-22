// navigation.tsx
import { Dashboard  as Dashicon} from "@mui/icons-material";
import { createTheme } from "@mui/material";
import { DashboardLayout } from "@toolpad/core";
import { AppProvider, type NavigationItem } from "@toolpad/core/AppProvider";
import { createBrowserRouter, Link, RouterProvider } from "react-router-dom";


export const router = createBrowserRouter([
  { path: "/dashboard", element: <DashboardPage /> },
  { path: "/users", element: <UsersPage /> },
  { path: "/settings", element: <SettingsPage /> },
]);

const fixedLightTheme = createTheme({
  palette: {
    mode: "light",
  },
});


export const NAVIGATION: NavigationItem[] = [
  {
    kind: "page",
    title: "Dashboard",
    icon: <Dashicon />,
    segment: "dashboard",
  },
  {
    kind: "page",
    title: "Users",
    icon: <span>👤</span>,
    segment: "users",
  },
  {
    kind: "page",
    title: "Settings",
    icon: <span>⚙️</span>,
    segment: "settings",
  },
];

// pages/DashboardPage.tsx
export function DashboardPage() {
  return <p>📊 Dashboard : lorem5000</p>;
}

// pages/UsersPage.tsx
export function UsersPage() {
  return <h1>👤 Users</h1>;
}

// pages/SettingsPage.tsx
export function SettingsPage() {
  return <h1>⚙️ Settings</h1>;
}


export default function Layout() {
  return (
    <AppProvider
      navigation={NAVIGATION}
      branding={{
        // logo: <Link to="/"><img src="assets/company_logo.png" alt="Linkfolio logo" /></Link>,
        logo : <img src="assets/company_logo.png" alt="Linkfolio logo" />,
        title: "",
        homeUrl: "/",
      }}
      theme={fixedLightTheme}
    >
      <DashboardLayout>
        {/* This is where routes render */}
        <RouterProvider router={router} />
      </DashboardLayout>
    </AppProvider>
  );
}