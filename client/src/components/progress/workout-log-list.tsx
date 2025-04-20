import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { BarChart, Calendar, Clock } from "lucide-react";

// Sample workout log data
const WORKOUT_LOGS = [
  {
    id: 1,
    name: "Chest & Triceps",
    date: "July 27, 2023",
    duration: 58,
    status: "completed",
    exercises: [
      "Bench Press: 4 x 8 @ 80kg",
      "Incline Press: 3 x 10 @ 65kg",
      "Cable Flyes: 3 x 12 @ 15kg",
      "Tricep Extensions: 3 x 12 @ 25kg"
    ]
  },
  {
    id: 2,
    name: "Back & Biceps",
    date: "July 25, 2023",
    duration: 65,
    status: "completed",
    exercises: [
      "Pull Ups: 4 x 8 @ BW",
      "Barbell Rows: 3 x 10 @ 70kg",
      "Lat Pulldowns: 3 x 12 @ 60kg",
      "Barbell Curls: 3 x 12 @ 35kg"
    ]
  },
  {
    id: 3,
    name: "Legs",
    date: "July 23, 2023",
    duration: 75,
    status: "completed",
    exercises: [
      "Squats: 4 x 8 @ 100kg",
      "Romanian Deadlifts: 3 x 10 @ 80kg",
      "Leg Press: 3 x 12 @ 150kg",
      "Calf Raises: 4 x 15 @ 60kg"
    ]
  },
  {
    id: 4,
    name: "Shoulders",
    date: "July 21, 2023",
    duration: 55,
    status: "completed",
    exercises: [
      "Overhead Press: 4 x 8 @ 55kg",
      "Lateral Raises: 3 x 12 @ 10kg",
      "Face Pulls: 3 x 15 @ 25kg",
      "Shrugs: 3 x 12 @ 70kg"
    ]
  }
];

export function WorkoutLogList() {
  return (
    <Card className="overflow-hidden">
      <ScrollArea className="h-[350px]">
        <CardContent className="p-0">
          <ul className="divide-y divide-border">
            {WORKOUT_LOGS.map((workout) => (
              <li key={workout.id} className="px-4 py-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h5 className="text-sm font-medium text-foreground">{workout.name}</h5>
                    <div className="mt-1 text-xs text-muted-foreground flex items-center">
                      <Calendar className="h-3 w-3 mr-1" />
                      {workout.date}
                      <span className="mx-1">·</span>
                      <Clock className="h-3 w-3 mr-1" />
                      {workout.duration} minutes
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-1">
                      {workout.exercises.map((exercise, idx) => (
                        <div key={idx} className="text-xs text-muted-foreground">
                          {exercise}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Badge variant="outline" className="bg-green-500/20 text-green-400 hover:bg-green-500/30">
                      {workout.status === "completed" ? "Completed" : "In Progress"}
                    </Badge>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </CardContent>
      </ScrollArea>
    </Card>
  );
}
