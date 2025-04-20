import { MainLayout } from "@/components/layout/main-layout";
import { StatsCard } from "@/components/dashboard/stats-card";
import { CalorieSummary } from "@/components/dashboard/calorie-summary";
import { WaterTracker } from "@/components/dashboard/water-tracker";
import { WorkoutWeek } from "@/components/dashboard/workout-week";
import { MaintenanceCalculator } from "@/components/calculator/maintenance-calculator";
import { MealList } from "@/components/meals/meal-list";
import { WorkoutPlanForm } from "@/components/workouts/workout-plan-form";
import { WorkoutPlanDisplay } from "@/components/workouts/workout-plan-display";
import { MealSuggestions } from "@/components/meals/meal-suggestions";
import { BlogCard } from "@/components/blog/blog-card";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { Loader2, Plus } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { user } = useAuth();
  const name = user?.name || user?.username || "User";
  
  // Get blogs for dashboard
  const { data: blogs, isLoading: blogsLoading } = useQuery({
    queryKey: ["/api/blogs"],
  });
  
  // Today's date for meal tracking
  const today = new Date().toISOString().split('T')[0];
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-5 border-b border-border">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-foreground sm:text-3xl">
                Welcome back, {name}
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Let's continue your fitness journey today
              </p>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <Link href="/workouts">
                <Button className="gap-2">
                  <Plus size={16} /> New Workout
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats cards */}
        <div className="mt-8 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard 
            title="Daily Calories"
            value="1,840"
            change={12}
            icon="calories"
            progress={60}
            progressColor="primary"
          />
          <StatsCard 
            title="Water Intake"
            value="1.2L"
            change={-8}
            icon="water"
            progress={40}
            progressColor="indigo"
          />
          <WorkoutWeek workoutsCompleted={3} />
          <CalorieSummary 
            remaining={460} 
            total={2300} 
            consumed={1840}
            percentage={80}
          />
        </div>

        {/* Calculator and Meal Tracker */}
        <div className="mt-10 grid gap-6 grid-cols-1 lg:grid-cols-2">
          <MaintenanceCalculator />
          <MealList date={today} limit={4} />
        </div>

        {/* Workout Plan Generator and Meal Suggestions */}
        <div className="mt-10 grid gap-6 grid-cols-1 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg shadow-lg overflow-hidden">
              <div className="px-4 py-5 sm:px-6 border-b border-border">
                <h3 className="text-lg font-medium text-card-foreground">Workout Plan Generator</h3>
                <p className="mt-1 text-sm text-muted-foreground">Create a personalized workout routine</p>
              </div>
              <div className="px-4 py-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <WorkoutPlanForm />
                <WorkoutPlanDisplay />
              </div>
            </div>
          </div>
          <MealSuggestions />
        </div>

        {/* Blog posts */}
        <div className="mt-10 mb-12">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-foreground">Hypertrophy & Muscle Gain Blog</h2>
            <p className="mt-1 text-sm text-muted-foreground">Latest articles to help you maximize your gains</p>
          </div>
          
          {blogsLoading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <>
              <div className="grid gap-6 grid-cols-1 md:grid-cols-3">
                {blogs?.slice(0, 3).map((blog: any) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link href="/blog">
                  <Button>View All Articles</Button>
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
