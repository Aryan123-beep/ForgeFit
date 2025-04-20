import { Scroll, ScrollArea } from "@/components/ui/scroll-area";

interface WorkoutPlanDisplayProps {
  fullWidth?: boolean;
}

// Sample workout plan data
const WORKOUT_PLAN = {
  name: "5-Day Split (Hypertrophy)",
  days: [
    {
      name: "Day 1: Chest & Triceps",
      color: "primary",
      exercises: [
        "Bench Press: 4 sets x 8-10 reps",
        "Incline Dumbbell Press: 3 sets x 10-12 reps",
        "Chest Flyes: 3 sets x 12-15 reps",
        "Tricep Pushdowns: 3 sets x 10-12 reps",
        "Skull Crushers: 3 sets x 10-12 reps"
      ]
    },
    {
      name: "Day 2: Back & Biceps",
      color: "accent",
      exercises: [
        "Pull-ups/Lat Pulldowns: 4 sets x 8-10 reps",
        "Barbell Rows: 3 sets x 10-12 reps",
        "Seated Cable Rows: 3 sets x 12-15 reps",
        "Barbell Curls: 3 sets x 10-12 reps",
        "Hammer Curls: 3 sets x 10-12 reps"
      ]
    },
    {
      name: "Day 3: Legs",
      color: "green",
      exercises: [
        "Squats: 4 sets x 8-10 reps",
        "Romanian Deadlifts: 3 sets x 10-12 reps",
        "Leg Press: 3 sets x 12-15 reps",
        "Leg Extensions: 3 sets x 12-15 reps",
        "Calf Raises: 4 sets x 15-20 reps"
      ]
    },
    {
      name: "Day 4: Shoulders",
      color: "yellow",
      exercises: [
        "Overhead Press: 4 sets x 8-10 reps",
        "Lateral Raises: 3 sets x 12-15 reps",
        "Front Raises: 3 sets x 12-15 reps",
        "Reverse Flyes: 3 sets x 12-15 reps",
        "Shrugs: 3 sets x 12-15 reps"
      ]
    },
    {
      name: "Day 5: Full Body (Light)",
      color: "blue",
      exercises: [
        "Incline Bench Press: 3 sets x 10-12 reps",
        "Pull Ups: 3 sets x 8-10 reps",
        "Dumbbell Lunges: 3 sets x 10-12 reps",
        "Lateral Raises: 3 sets x 12-15 reps",
        "Cable Curls: 3 sets x 12-15 reps"
      ]
    }
  ]
};

export function WorkoutPlanDisplay({ fullWidth = false }: WorkoutPlanDisplayProps) {
  // Helper function to get color classes
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'primary':
        return 'text-primary';
      case 'accent':
        return 'text-accent';
      case 'green':
        return 'text-green-500';
      case 'yellow':
        return 'text-yellow-500';
      case 'blue':
        return 'text-blue-500';
      default:
        return 'text-primary';
    }
  };
  
  return (
    <ScrollArea className={`${fullWidth ? 'h-[500px]' : 'h-[350px]'} pr-4`}>
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <h4 className="text-sm font-semibold text-foreground">{WORKOUT_PLAN.name}</h4>
        </div>
        
        {WORKOUT_PLAN.days.map((day, index) => (
          <div key={index} className="bg-muted p-3 rounded-lg">
            <h5 className={`text-xs font-semibold ${getColorClasses(day.color)} mb-2`}>
              {day.name}
            </h5>
            <ul className="text-xs text-muted-foreground space-y-1">
              {day.exercises.map((exercise, idx) => (
                <li key={idx}>{exercise}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
