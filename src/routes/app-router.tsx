import { createBrowserRouter, type RouteObject } from "react-router";

import { AdminLayout } from "@/layouts/admin-layout";
import { AuthLayout } from "@/layouts/auth-layout";
import { UserLayout } from "@/layouts/user-layout";
import { PagePlaceholder } from "@/components/shared/page-placeholder";
import { DashboardPage } from "@/pages/app/dashboard-page";
import { ForgotPasswordPage } from "@/pages/auth/forgot-password-page";
import { LoginPage } from "@/pages/auth/login-page";
import { OnboardingPage } from "@/pages/auth/onboarding-page";
import { RegisterPage } from "@/pages/auth/register-page";
import { VerifyEmailPage } from "@/pages/auth/verify-email-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { SuspendedPage } from "@/pages/suspended-page";
import {
  RedirectIfAuthenticated,
  RequireRole,
  RootRedirect,
} from "@/routes/route-guards";

interface PlaceholderEntry {
  path: string;
  title: string;
  description: string;
}

const USER_PLACEHOLDERS: PlaceholderEntry[] = [
  { path: "/app/discover", title: "Discover Activities", description: "Browse the four activity categories and choose what you want to do." },
  { path: "/app/activity-preferences", title: "Activity Preferences", description: "Set your area, date, time, budget, and group preference." },
  { path: "/app/vibe-check", title: "Vibe Check", description: "Answer four quick questions about how you like to socialize." },
  { path: "/app/matching", title: "Your Matches", description: "Compatible groups based on your activity request." },
  { path: "/app/groups/:groupId", title: "Group Details", description: "Members, schedule, and capacity for your group." },
  { path: "/app/my-circle", title: "My Circle", description: "Your current, upcoming, and past groups." },
  { path: "/app/groups/:groupId/room", title: "Group Room", description: "Chat with your group and follow your booking." },
  { path: "/app/bookings", title: "Bookings", description: "Track the status of your reservation." },
  { path: "/app/profile", title: "Profile", description: "Your personal details, interests, and activity history." },
  { path: "/app/profile/edit", title: "Edit Profile", description: "Update your name, photo, interests, and introduction." },
  { path: "/app/ice-breaking", title: "Ice-Breaking Kit", description: "Conversation prompts and an off-screen timer for your group." },
];

const ADMIN_PLACEHOLDERS: PlaceholderEntry[] = [
  { path: "/admin/dashboard", title: "Overview", description: "Operational summary of users, groups, and reservations." },
  { path: "/admin/users", title: "Users", description: "Search, filter, and manage demo accounts." },
  { path: "/admin/groups", title: "Groups", description: "Monitor group formation and member details." },
  { path: "/admin/venues", title: "Venues", description: "Manage fictional demo venues and their availability." },
  { path: "/admin/reservations", title: "Reservations", description: "Process reservation requests from groups." },
  { path: "/admin/reports", title: "Reports", description: "Activity, reservation, and participation reports." },
];

function toPlaceholderRoutes(entries: PlaceholderEntry[]): RouteObject[] {
  return entries.map(({ path, title, description }) => ({
    path,
    element: <PagePlaceholder title={title} description={description} />,
  }));
}

export const router = createBrowserRouter([
  { path: "/", element: <RootRedirect /> },
  { path: "/suspended", element: <SuspendedPage /> },
  { path: "/onboarding/profile", element: <OnboardingPage /> },
  {
    element: <RedirectIfAuthenticated />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: "/login", element: <LoginPage /> },
          { path: "/register", element: <RegisterPage /> },
          { path: "/verify-email", element: <VerifyEmailPage /> },
          { path: "/forgot-password", element: <ForgotPasswordPage /> },
        ],
      },
    ],
  },
  {
    element: <RequireRole role="user" />,
    children: [
      {
        element: <UserLayout />,
        children: [
          { path: "/app/dashboard", element: <DashboardPage /> },
          ...toPlaceholderRoutes(USER_PLACEHOLDERS),
        ],
      },
    ],
  },
  {
    element: <RequireRole role="admin" />,
    children: [
      {
        element: <AdminLayout />,
        children: toPlaceholderRoutes(ADMIN_PLACEHOLDERS),
      },
    ],
  },
  { path: "*", element: <NotFoundPage /> },
]);
