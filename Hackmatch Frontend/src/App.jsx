import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

// Pages
import Landing from "./pages/Landing";
import Auth from "./pages/Auth";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import SwipeMatch from "./pages/SwipeMatch";
import TeamBuilder from "./pages/TeamBuilder";
import Chat from "./pages/Chat";
import Hackathons from "./pages/Hackathons";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Layout
import AppShell from "./components/app-shell";
import { AuthProvider, useAuth } from "./Context/Context";

const queryClient = new QueryClient();

// 🔐 Protected Route
const ProtectedRoute = ({ children}) => {
  const {isAuth , loading} = useAuth();

  if(loading){
    return <p>Loading...</p>
  }

  if(!isAuth){
    return <Navigate to="/login" replace />
  }

  const onboardingDone = localStorage.getItem("onboardingDone")

  if(!onboardingDone && location.pathname !== "/onboarding"){
    return <Navigate to='/onboarding' replace />
  }

  return children;
};

// 🚫 Public Route
const PublicRoute = ({ children}) => {
  const {isAuth} = useAuth();

  const onboardingDone = localStorage.getItem("onboardingDone");

  if (isAuth && onboardingDone) return <Navigate to="/dashboard" replace />;
  return children;
};

const App = () => {


  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />

          <Routes>

            {/* LANDING */}
            <Route path="/" element={<Landing />} />

            {/* AUTH */}
            <Route
              path="/login"
              element={
                <PublicRoute>
                  <Auth />
                </PublicRoute>
              }
            />

            {/* ONBOARDING */}
            <Route
              path="/onboarding"
              element={
                <ProtectedRoute>
                  <Onboarding />
                </ProtectedRoute>
              }
            />

            {/* MAIN APP WITH SIDEBAR */}
            <Route
              element={
                <ProtectedRoute>
                  <AppShell />
                </ProtectedRoute>
              }
            >
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/swipe" element={<SwipeMatch />} />
              <Route path="/team-builder" element={<TeamBuilder />} />
              <Route path="/chat" element={<Chat />} />
              <Route path="/hackathons" element={<Hackathons />} />
              <Route path="/profile" element={<Profile />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFound />} />

          </Routes>

      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;