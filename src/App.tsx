import { RouterProvider } from "react-router";

import { AuthProvider } from "@/context/auth-provider";
import { router } from "@/routes/app-router";

export function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  );
}

export default App;
