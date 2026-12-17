import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import SignIn from "./pages/SignIn";
import SignUp from "./pages/signUp";
import ForgotPassword from "./pages/ForgotPassword";
export const serverUrl = "http://localhost:8000"

const App = () => {
  const route = createBrowserRouter([
    {
      path: "/signup",
      element: <SignUp />,
    },
    {
      path: "/signin",
      element: <SignIn />,
    },
    {
      path: "/forgot-password",
      element: <ForgotPassword />,
    },

  ]);

  return (
    <div>
      <RouterProvider router={route}></RouterProvider>
    </div>
  );
};

export default App;
