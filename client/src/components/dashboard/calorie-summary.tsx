import { Calculator } from "lucide-react";

interface CalorieSummaryProps {
  remaining: number;
  total: number;
  consumed: number;
  percentage: number;
  showLabel?: boolean;
}

export function CalorieSummary({ 
  remaining, 
  total, 
  consumed, 
  percentage, 
  showLabel = true 
}: CalorieSummaryProps) {
  // Calculate the stroke-dashoffset value for the circle
  const calculateOffset = (percent: number) => {
    const circumference = 2 * Math.PI * 30; // 2π × radius
    return circumference - (percent / 100) * circumference;
  };
  
  const offset = calculateOffset(percentage);
  
  return (
    <div className="bg-card shadow rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="px-4 py-5 sm:p-6">
        {showLabel && (
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-purple-500/20 rounded-md p-3">
              <Calculator className="text-purple-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-muted-foreground truncate">
                  Calories Remaining
                </dt>
                <dd>
                  <div className="flex items-baseline">
                    <div className="text-2xl font-semibold text-card-foreground">
                      {remaining}
                    </div>
                    <div className="ml-2 flex items-baseline text-sm font-semibold text-green-400">
                      <span>of {total}</span>
                    </div>
                  </div>
                </dd>
              </dl>
            </div>
          </div>
        )}
        
        <div className="mt-4 flex items-center justify-center">
          <svg className="w-24 h-24 transform -rotate-90">
            <circle 
              className="text-background-darker" 
              strokeWidth="5" 
              stroke="currentColor" 
              fill="transparent" 
              r="30" 
              cx="42" 
              cy="42"
            />
            <circle 
              className="text-accent transition-all duration-1000 ease-in-out" 
              strokeWidth="5" 
              strokeDasharray="188.5" 
              strokeDashoffset={offset} 
              stroke="currentColor" 
              fill="transparent" 
              r="30" 
              cx="42" 
              cy="42"
              strokeLinecap="round"
            />
            <text 
              x="42" 
              y="42" 
              textAnchor="middle" 
              dominantBaseline="middle" 
              className="text-sm font-medium text-card-foreground"
            >
              {percentage}%
            </text>
          </svg>
        </div>
        
        {!showLabel && (
          <div className="mt-4 text-center">
            <div className="text-sm font-medium text-card-foreground">{consumed} / {total} kcal</div>
            <div className="text-xs text-muted-foreground">{remaining} calories remaining</div>
          </div>
        )}
      </div>
    </div>
  );
}
