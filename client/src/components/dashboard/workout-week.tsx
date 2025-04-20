import { Dumbbell } from "lucide-react";

interface WorkoutWeekProps {
  workoutsCompleted: number;
}

export function WorkoutWeek({ workoutsCompleted }: WorkoutWeekProps) {
  const daysOfWeek = ["M", "T", "W", "T", "F", "S", "S"];
  // This represents which days of the week have completed workouts based on the count
  // For demo purposes, we'll say the first N days have workouts
  const completedDays = Array(7).fill(false).map((_, index) => index < workoutsCompleted);
  
  return (
    <div className="bg-card shadow rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          <div className="flex-shrink-0 bg-green-500/20 rounded-md p-3">
            <Dumbbell className="text-green-500" />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-muted-foreground truncate">
                Workouts This Week
              </dt>
              <dd>
                <div className="flex items-baseline">
                  <div className="text-2xl font-semibold text-card-foreground">
                    {workoutsCompleted}
                  </div>
                  <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                    <svg className="self-center flex-shrink-0 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                    </svg>
                    <span>20%</span>
                  </div>
                </div>
              </dd>
            </dl>
          </div>
        </div>
        
        <div className="mt-4 grid grid-cols-7 gap-1">
          {daysOfWeek.map((day, index) => (
            <div key={index} className="h-9 rounded flex flex-col items-center justify-center">
              <span className="text-xs text-muted-foreground mb-1">{day}</span>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                completedDays[index] 
                  ? "bg-green-500 text-white" 
                  : "border-2 border-dashed border-muted-foreground/30"
              }`}>
                {completedDays[index] && (
                  <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
