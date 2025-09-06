import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate,

} from "react-router-dom";
import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { LoginForm } from "./components/auth/LoginForm";
import { SignupForm } from "./components/auth/SignupForm";
import { SidbarNavigations } from "./common/RouteData";
import "react-phone-input-2/lib/style.css";

import DashboardLayout from "./layout/DashboardLayout";
function AuthWrapper() {
  const { user } = useAuth();
  const [isSignup, setIsSignup] = useState(false);

  if (!user) {
    return isSignup ? (
      <SignupForm onToggleForm={() => setIsSignup(false)} />
    ) : (
      <LoginForm onToggleForm={() => setIsSignup(true)} />
    );
  }

  return <MainApp />;
}

function MainApp() {
  const navigate = useNavigate();
  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <>
      <Routes>
        <Route path="/dashboard" element={<DashboardLayout />}>
          {SidbarNavigations.map((page, index) => (
            <Route
              path={page?.href}
              element={
                <page.component />
              }
              key={index}
            />
          ))
          }

        </Route>
      </Routes>
    </>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <AuthWrapper />
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
