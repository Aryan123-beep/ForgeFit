import { LucideIcon, Activity, Droplet, Dumbbell, Calculator } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: string;
  change?: number;
  icon: "calories" | "water" | "workouts" | "calculator";
  progress?: number;
  progressColor?: string;
}

export function StatsCard({ title, value, change, icon, progress, progressColor = "primary" }: StatsCardProps) {
  // Determine which icon to display
  const IconComponent = () => {
    switch (icon) {
      case "calories":
        return <Activity className="text-blue-500" />;
      case "water":
        return <Droplet className="text-indigo-500" />;
      case "workouts":
        return <Dumbbell className="text-green-500" />;
      case "calculator":
        return <Calculator className="text-purple-500" />;
      default:
        return <Activity className="text-blue-500" />;
    }
  };
  
  // Determine color class for progress bar
  const progressColorClass = () => {
    switch (progressColor) {
      case "primary":
        return "bg-primary";
      case "indigo":
        return "bg-indigo-500";
      case "green":
        return "bg-green-500";
      case "purple":
        return "bg-purple-500";
      default:
        return "bg-primary";
    }
  };
  
  // Determine color class for background of icon
  const iconBgColorClass = () => {
    switch (icon) {
      case "calories":
        return "bg-blue-500/20";
      case "water":
        return "bg-indigo-500/20";
      case "workouts":
        return "bg-green-500/20";
      case "calculator":
        return "bg-purple-500/20";
      default:
        return "bg-blue-500/20";
    }
  };
  
  return (
    <div className="bg-card shadow rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center">
          <div className={`flex-shrink-0 ${iconBgColorClass()} rounded-md p-3`}>
            <IconComponent />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-muted-foreground truncate">
                {title}
              </dt>
              <dd>
                <div className="flex items-baseline">
                  <div className="text-2xl font-semibold text-card-foreground">
                    {value}
                  </div>
                  {change !== undefined && (
                    <div className={`ml-2 flex items-baseline text-sm font-semibold ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      <svg className="self-center flex-shrink-0 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={change >= 0 ? "M5 10l7-7m0 0l7 7m-7-7v18" : "M19 14l-7 7m0 0l-7-7m7 7V3"} />
                      </svg>
                      <span>{Math.abs(change)}%</span>
                    </div>
                  )}
                </div>
              </dd>
            </dl>
          </div>
        </div>
        
        {progress !== undefined && (
          <div className="mt-4">
            <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                <div>
                  <span className={`text-xs font-semibold inline-block text-${progressColor}`}>
                    Progress
                  </span>
                </div>
                <div className="text-right">
                  <span className={`text-xs font-semibold inline-block text-${progressColor}`}>
                    {progress}%
                  </span>
                </div>
              </div>
              <div className={`overflow-hidden h-2 mb-4 text-xs flex rounded bg-${progressColor}/20`}>
                <div 
                  className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${progressColorClass()}`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
