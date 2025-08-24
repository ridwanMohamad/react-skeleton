import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import NotFoundPage from "@/shared/pages/NotFoundPage";
import { ProtectedRoute } from "@/shared/lib/ProtectedRoute";
import { HomePage } from "../features/home/pages/Home";
import { Layout } from "../shared/layouts/Layout";

const LoginPages = lazy(() =>
  import("@/features/auth/pages/LoginPage").then((module) => ({
    default: module.LoginPage,
  }))
);

export const AppRouter = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <Routes>
      <Route path="/login" element={<LoginPages />} />
      <Route
        path="/"
        element={
          <Layout>
            
          {/* <ProtectedRoute> */}
            <HomePage />
          {/* </ProtectedRoute> */}
          </Layout>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  </Suspense>
);
