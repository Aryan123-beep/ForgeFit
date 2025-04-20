import { MainLayout } from "@/components/layout/main-layout";
import { useState } from "react";
import { MealList } from "@/components/meals/meal-list";
import { WaterTracker } from "@/components/dashboard/water-tracker";
import { CalorieSummary } from "@/components/dashboard/calorie-summary";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { AddMealDialog } from "@/components/meals/add-meal-dialog";

export default function MealTrackerPage() {
  const [date, setDate] = useState<Date>(new Date());
  const [isAddMealOpen, setIsAddMealOpen] = useState(false);
  
  const formattedDate = format(date, 'yyyy-MM-dd');
  const displayDate = format(date, 'MMMM d, yyyy');
  const isToday = format(new Date(), 'yyyy-MM-dd') === formattedDate;
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-5 border-b border-border mb-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-foreground sm:text-3xl">
                Daily Nutrition Tracker
              </h2>
              <div className="mt-1 flex flex-col sm:flex-row sm:flex-wrap sm:mt-0 sm:space-x-6">
                <div className="mt-2 flex items-center text-sm text-muted-foreground">
                  <CalendarIcon className="mr-1.5 h-5 w-5 text-muted-foreground" />
                  {displayDate} {isToday && <span className="ml-2 text-primary">(Today)</span>}
                </div>
              </div>
            </div>
            <div className="mt-4 flex space-x-3 md:mt-0 md:ml-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "justify-start text-left font-normal",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {format(date, "PPP")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="end">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={(date) => date && setDate(date)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              
              <Button onClick={() => setIsAddMealOpen(true)}>
                <Plus className="mr-2 h-4 w-4" /> Add Meal
              </Button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <MealList date={formattedDate} showHeader={false} />
          </div>
          
          <div className="space-y-8">
            <div className="bg-card rounded-lg shadow overflow-hidden">
              <div className="px-4 py-5 sm:px-6 border-b border-border">
                <h3 className="text-lg font-medium text-card-foreground">Nutrition Summary</h3>
                <p className="mt-1 text-sm text-muted-foreground">Today's macronutrient breakdown</p>
              </div>
              <div className="px-4 py-5 sm:p-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium text-foreground">Protein</span>
                      <span className="text-muted-foreground">92g / 120g</span>
                    </div>
                    <div className="h-2 bg-blue-900/20 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-600" style={{ width: "77%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium text-foreground">Carbs</span>
                      <span className="text-muted-foreground">210g / 230g</span>
                    </div>
                    <div className="h-2 bg-yellow-900/20 rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-600" style={{ width: "91%" }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="font-medium text-foreground">Fat</span>
                      <span className="text-muted-foreground">65g / 77g</span>
                    </div>
                    <div className="h-2 bg-red-900/20 rounded-full overflow-hidden">
                      <div className="h-full bg-red-600" style={{ width: "85%" }}></div>
                    </div>
                  </div>
                </div>
                
                <div className="mt-6">
                  <CalorieSummary 
                    remaining={460} 
                    total={2300} 
                    consumed={1840}
                    percentage={80}
                    showLabel={false}
                  />
                </div>
              </div>
            </div>
            
            <WaterTracker 
              consumed={1200} 
              goal={3000} 
              date={formattedDate}
            />
          </div>
        </div>
      </div>
      
      <AddMealDialog 
        open={isAddMealOpen} 
        onOpenChange={setIsAddMealOpen}
        date={formattedDate}
      />
    </MainLayout>
  );
}
