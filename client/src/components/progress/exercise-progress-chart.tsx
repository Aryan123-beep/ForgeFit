import { Card, CardContent } from "@/components/ui/card";

interface ProgressPoint {
  date: string;
  weight: number;
}

interface ExerciseProgressChartProps {
  exerciseName: string;
  progress: ProgressPoint[];
  improvement: string;
  color: "primary" | "accent" | "secondary";
}

export function ExerciseProgressChart({ 
  exerciseName, 
  progress, 
  improvement,
  color = "primary" 
}: ExerciseProgressChartProps) {
  // Find min and max for scaling
  const weights = progress.map(p => p.weight);
  const maxWeight = Math.max(...weights);
  const minWeight = Math.min(...weights);
  const range = maxWeight - minWeight;
  
  // Function to scale weights to chart heights (20% to 100%)
  const scaleWeight = (weight: number) => {
    if (range === 0) return 50; // If all weights are the same, show at 50%
    return 20 + ((weight - minWeight) / range) * 80; // Scale to 20%-100%
  };
  
  // Get the color class for the bars
  const getColorClass = () => {
    switch (color) {
      case "primary":
        return "bg-primary";
      case "accent":
        return "bg-accent";
      case "secondary":
        return "bg-secondary";
      default:
        return "bg-primary";
    }
  };
  
  // Get the color class for the text
  const getTextColorClass = () => {
    switch (color) {
      case "primary":
        return "text-primary";
      case "accent":
        return "text-accent";
      case "secondary":
        return "text-secondary";
      default:
        return "text-primary";
    }
  };
  
  return (
    <Card className="overflow-hidden">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h5 className="text-sm font-medium text-foreground">{exerciseName}</h5>
          <span className="text-xs font-medium text-green-400">{improvement}</span>
        </div>
        
        <div className="h-16 bg-muted rounded-lg overflow-hidden">
          <div className="h-full w-full flex items-end">
            {progress.map((point, index) => (
              <div 
                key={index} 
                className={`h-[${scaleWeight(point.weight)}%] w-[10%] ${getColorClass()} relative group`}
                style={{ height: `${scaleWeight(point.weight)}%` }}
              >
                <div className="hidden group-hover:block absolute -top-8 left-1/2 transform -translate-x-1/2 bg-background border border-border rounded px-2 py-1 text-xs whitespace-nowrap z-10">
                  {point.weight} kg - {point.date}
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-between mt-1">
          <span className="text-xs text-muted-foreground">{progress[0].date}</span>
          <span className="text-xs text-muted-foreground">{progress[progress.length - 1].date}</span>
        </div>
        
        <div className="flex justify-between items-center mt-2">
          <div>
            <span className="text-xs text-muted-foreground">Starting: </span>
            <span className="text-xs font-medium text-foreground">{progress[0].weight} kg</span>
          </div>
          <div>
            <span className="text-xs text-muted-foreground">Current: </span>
            <span className={`text-xs font-medium ${getTextColorClass()}`}>
              {progress[progress.length - 1].weight} kg
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
