import MyFamily from "@/features/MyFamily/MyFamily.tsx";
import SettingsLanding from "@/features/settings/SettingsLanding.tsx";
import App from "@/layouts/App.tsx";
import StartingUp from "@/layouts/StartingUp.tsx";
import AuthCallback from "@auth/components/AuthCallback.tsx";
import CheckEmail from "@auth/components/CheckEmail.tsx";
import ForgotPassword from "@auth/components/ForgotPassword.tsx";
import Landing from "@auth/components/Landing.tsx";
import ResetPassword from "@auth/components/ResetPassword.tsx";
import SignUp from "@auth/components/SignUp.tsx";
import { GET_STARTED, MY_FAMILY, SETTINGS } from "@copy/general.ts";
import ErrorPage from "@navigation/components/ErrorPage.tsx";
import PageNotFound from "@navigation/components/PageNotFound.tsx";
import AuthGate from "@navigation/routeGates/AuthGate.tsx";
import DashboardGate from "@navigation/routeGates/DashboardGate.tsx";
import type { RouteTypes } from "@navigation/types/routeTypes.ts";
import Onboarding from "@onboarding/components/Onboarding.tsx";
import { createBrowserRouter } from "react-router";
import Login from "./features/auth/components/Login.tsx";

const guest = (children: RouteTypes[]): RouteTypes => ({
  element: <AuthGate requireAuth={false} />,
  children,
});

const auth = (children: RouteTypes[]): RouteTypes => ({
  element: <AuthGate requireAuth={true} />,
  children,
});

const dashboard = (children: RouteTypes[]): RouteTypes => ({
  element: <DashboardGate requireDashboard={true} />,
  children,
});

const onboarding = (children: RouteTypes[]): RouteTypes => ({
  element: <DashboardGate requireDashboard={false} />,
  children,
});

const routes: RouteTypes[] = [
  {
    Component: StartingUp,
    children: [
      {
        path: "/auth-callback",
        Component: AuthCallback,
      },
      {
        path: "/reset-password",
        Component: ResetPassword,
        handle: { header: { showBackButton: true, backButtonRoute: "/" } },
      },
      {
        path: "/error-page",
        Component: ErrorPage,
        handle: { header: { showBackButton: true, backButtonRoute: "/" } },
      },
      {
        path: "*",
        Component: PageNotFound,
        handle: { header: { showBackButton: true, backButtonRoute: "/" } },
      },
    ],
  },

  guest([
    {
      path: "/",
      Component: Landing,
    },
    {
      Component: StartingUp,
      children: [
        {
          path: "/sign-up",
          Component: SignUp,
          handle: { header: { showBackButton: true, backButtonRoute: "/" } },
        },
        {
          path: "/login",
          Component: Login,
          handle: { header: { showBackButton: true, backButtonRoute: "/" } },
        },
        {
          path: "/forgot-password",
          Component: ForgotPassword,
          handle: {
            header: { showBackButton: true, backButtonRoute: "/login" },
          },
        },
        {
          path: "/check-email",
          Component: CheckEmail,
          handle: { header: { showBackButton: true, backButtonRoute: "/" } },
        },
      ],
    },
  ]),

  auth([
    onboarding([
      {
        Component: App,
        children: [
          {
            path: "/onboarding",
            Component: Onboarding,
            handle: { header: { title: GET_STARTED } },
          },
        ],
      },
    ]),

    dashboard([
      {
        Component: App,
        children: [
          {
            path: "/my-family",
            Component: MyFamily,
            handle: {
              header: {
                title: MY_FAMILY,
                // overflowMenu: "dashboard",
              },
            },
          },
          {
            path: "/settings",
            Component: SettingsLanding,
            handle: {
              header: {
                title: SETTINGS,
                // showBackButton: true,
                // backButtonRoute: "/dashboard",
                // overflowMenu: "settings",
              },
            },
          },
        ],
      },
    ]),
  ]),
];

export const router = createBrowserRouter(routes);
