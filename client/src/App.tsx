import { Switch, Route } from "wouter";
import { AuthProvider } from "@/hooks/use-auth";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import NotFound from "@/pages/not-found";
import HomePage from "@/pages/home-page";
import AuthPage from "@/pages/auth-page";
import CalorieCalculatorPage from "@/pages/calorie-calculator-page";
import MealTrackerPage from "@/pages/meal-tracker-page";
import WorkoutGeneratorPage from "@/pages/workout-generator-page";
import ProgressTrackerPage from "@/pages/progress-tracker-page";
import BlogPage from "@/pages/blog-page";
import { ProtectedRoute } from "./lib/protected-route";

function Router() {
  return (
    <Switch>
      <ProtectedRoute path="/" component={HomePage} />
      <Route path="/auth" component={AuthPage} />
      <ProtectedRoute path="/calculator" component={CalorieCalculatorPage} />
      <ProtectedRoute path="/meals" component={MealTrackerPage} />
      <ProtectedRoute path="/workouts" component={WorkoutGeneratorPage} />
      <ProtectedRoute path="/progress" component={ProgressTrackerPage} />
      <ProtectedRoute path="/blog" component={BlogPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="dark" attribute="class">
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Router />
        </AuthProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
