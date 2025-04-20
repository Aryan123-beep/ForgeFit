import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ExerciseProgressChart } from "@/components/progress/exercise-progress-chart";
import { WorkoutLogList } from "@/components/progress/workout-log-list";
import { LogWorkoutDialog } from "@/components/progress/log-workout-dialog";
import { Plus } from "lucide-react";

export default function ProgressTrackerPage() {
  const [timeRange, setTimeRange] = useState("30");
  const [isLogWorkoutOpen, setIsLogWorkoutOpen] = useState(false);
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-5 border-b border-border mb-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-foreground sm:text-3xl">
                Workout Progress Tracker
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Monitor your strength gains and workout consistency over time
              </p>
            </div>
            <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Select time range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="30">Past 30 Days</SelectItem>
                  <SelectItem value="90">Past 3 Months</SelectItem>
                  <SelectItem value="180">Past 6 Months</SelectItem>
                  <SelectItem value="365">Past Year</SelectItem>
                </SelectContent>
              </Select>
              
              <Button onClick={() => setIsLogWorkoutOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Log Workout
              </Button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-medium text-foreground mb-4">Top Exercises Progress</h3>
            <div className="space-y-6">
              <ExerciseProgressChart 
                exerciseName="Bench Press" 
                progress={[
                  { date: "June 28", weight: 75 },
                  { date: "July 05", weight: 77.5 },
                  { date: "July 12", weight: 75 },
                  { date: "July 19", weight: 77.5 },
                  { date: "July 28", weight: 80 },
                ]}
                improvement="+5 kg in 30 days"
                color="primary"
              />
              
              <ExerciseProgressChart 
                exerciseName="Squat" 
                progress={[
                  { date: "June 28", weight: 90 },
                  { date: "July 05", weight: 92.5 },
                  { date: "July 12", weight: 95 },
                  { date: "July 19", weight: 97.5 },
                  { date: "July 28", weight: 100 },
                ]}
                improvement="+10 kg in 30 days"
                color="accent"
              />
              
              <ExerciseProgressChart 
                exerciseName="Deadlift" 
                progress={[
                  { date: "June 28", weight: 110 },
                  { date: "July 05", weight: 115 },
                  { date: "July 12", weight: 117.5 },
                  { date: "July 19", weight: 120 },
                  { date: "July 28", weight: 125 },
                ]}
                improvement="+15 kg in 30 days"
                color="secondary"
              />
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-medium text-foreground mb-4">Recent Workouts</h3>
            <WorkoutLogList />
          </div>
        </div>
        
        <div className="mt-10 bg-card rounded-lg shadow-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-border">
            <h3 className="text-lg font-medium text-card-foreground">Monthly Stats</h3>
            <p className="mt-1 text-sm text-muted-foreground">Your workout performance this month</p>
          </div>
          <div className="px-4 py-5 sm:p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-background p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Total Workouts</div>
              <div className="mt-1 flex items-baseline">
                <div className="text-2xl font-semibold text-foreground">12</div>
                <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                  <svg className="self-center flex-shrink-0 h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  <span className="ml-1">20%</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">vs. last month</div>
            </div>
            
            <div className="bg-background p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Avg. Workout Duration</div>
              <div className="mt-1 flex items-baseline">
                <div className="text-2xl font-semibold text-foreground">62 min</div>
                <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                  <svg className="self-center flex-shrink-0 h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  <span className="ml-1">5%</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">vs. last month</div>
            </div>
            
            <div className="bg-background p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Volume Lifted</div>
              <div className="mt-1 flex items-baseline">
                <div className="text-2xl font-semibold text-foreground">12,450 kg</div>
                <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                  <svg className="self-center flex-shrink-0 h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  <span className="ml-1">15%</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">vs. last month</div>
            </div>
            
            <div className="bg-background p-4 rounded-lg">
              <div className="text-sm text-muted-foreground">Consistency Score</div>
              <div className="mt-1 flex items-baseline">
                <div className="text-2xl font-semibold text-foreground">8.7/10</div>
                <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                  <svg className="self-center flex-shrink-0 h-4 w-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                  <span className="ml-1">1.2</span>
                </div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">vs. last month</div>
            </div>
          </div>
        </div>
      </div>
      
      <LogWorkoutDialog
        open={isLogWorkoutOpen}
        onOpenChange={setIsLogWorkoutOpen}
      />
    </MainLayout>
  );
}
