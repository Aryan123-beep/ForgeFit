import { useQuery } from "@tanstack/react-query";
import { Loader2, Plus, MoreVertical, Coffee, Utensils, Apple, Drumstick } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { AddMealDialog } from "./add-meal-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface MealListProps {
  date: string;
  limit?: number;
  showHeader?: boolean;
}

export function MealList({ date, limit, showHeader = true }: MealListProps) {
  const [isAddMealOpen, setIsAddMealOpen] = useState(false);
  const { toast } = useToast();
  
  const { data: meals, isLoading } = useQuery({
    queryKey: ["/api/meals", { date }],
  });
  
  const deleteMealMutation = useMutation({
    mutationFn: async (mealId: number) => {
      await apiRequest("DELETE", `/api/meals/${mealId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meals"] });
      toast({
        title: "Meal deleted",
        description: "Your meal has been successfully deleted.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to delete meal",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  
  // Function to get meal icon based on type
  const getMealIcon = (mealType: string) => {
    switch (mealType.toLowerCase()) {
      case 'breakfast':
        return <Coffee className="text-yellow-500" />;
      case 'lunch':
        return <Utensils className="text-green-500" />;
      case 'dinner':
        return <Drumstick className="text-red-500" />;
      case 'snack':
        return <Apple className="text-orange-500" />;
      default:
        return <Utensils className="text-blue-500" />;
    }
  };
  
  // Function to handle meal deletion
  const handleDeleteMeal = (mealId: number) => {
    deleteMealMutation.mutate(mealId);
  };
  
  // Display meals, limited if specified
  const displayMeals = limit ? meals?.slice(0, limit) : meals;
  
  // Calculate total nutrition
  const totalNutrition = meals?.reduce((acc: any, meal: any) => {
    return {
      calories: (acc.calories || 0) + meal.calories,
      protein: (acc.protein || 0) + (meal.protein || 0),
      fat: (acc.fat || 0) + (meal.fat || 0),
      carbs: (acc.carbs || 0) + (meal.carbs || 0),
    };
  }, {});
  
  return (
    <Card>
      {showHeader && (
        <CardHeader className="flex flex-row items-center justify-between border-b border-border pb-4">
          <div>
            <CardTitle>Today's Meals</CardTitle>
            <CardDescription>Track your food intake for {format(new Date(date), 'MMMM d')}</CardDescription>
          </div>
          <Button 
            size="sm" 
            className="gap-1"
            onClick={() => setIsAddMealOpen(true)}
          >
            <Plus size={16} /> Add Meal
          </Button>
        </CardHeader>
      )}
      
      {totalNutrition && (
        <div className="px-4 py-3 border-b border-border bg-muted/50">
          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/30">
              <span className="font-medium mr-1">Calories:</span>
              {totalNutrition.calories}/{2300}
            </Badge>
            <Badge variant="outline" className="bg-green-500/20 text-green-400 hover:bg-green-500/30">
              <span className="font-medium mr-1">Protein:</span>
              {Math.round(totalNutrition.protein)}g/120g
            </Badge>
            <Badge variant="outline" className="bg-red-500/20 text-red-400 hover:bg-red-500/30">
              <span className="font-medium mr-1">Fat:</span>
              {Math.round(totalNutrition.fat)}g/77g
            </Badge>
            <Badge variant="outline" className="bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30">
              <span className="font-medium mr-1">Carbs:</span>
              {Math.round(totalNutrition.carbs)}g/230g
            </Badge>
          </div>
        </div>
      )}
      
      <CardContent className="p-0">
        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <ul className="divide-y divide-border max-h-[400px] overflow-y-auto">
            {displayMeals?.length > 0 ? (
              displayMeals.map((meal: any) => (
                <li key={meal.id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/20 flex items-center justify-center">
                          {getMealIcon(meal.mealType)}
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-foreground">{meal.name}</div>
                          <div className="text-xs text-muted-foreground">{meal.time}</div>
                        </div>
                      </div>
                      <div className="flex items-center">
                        <span className="text-sm font-semibold text-foreground">{meal.calories} kcal</span>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="ml-2">
                              <MoreVertical size={16} className="text-muted-foreground" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleDeleteMeal(meal.id)}>
                              Delete Meal
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                    <div className="mt-2 text-sm text-muted-foreground">
                      {meal.items?.length > 0 ? (
                        <ul className="list-disc pl-5 space-y-1">
                          {meal.items.map((item: any) => (
                            <li key={item.id}>
                              {item.name} ({item.calories} kcal)
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="italic">No items added</p>
                      )}
                    </div>
                  </div>
                </li>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
                <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <Utensils size={24} className="text-primary" />
                </div>
                <h3 className="text-lg font-medium text-foreground">No meals logged yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Start tracking your nutrition by adding your meals
                </p>
                <Button 
                  className="mt-4"
                  onClick={() => setIsAddMealOpen(true)}
                >
                  Add Your First Meal
                </Button>
              </div>
            )}
          </ul>
        )}
        
        {limit && meals?.length > limit && (
          <div className="p-4 text-center">
            <Button 
              variant="outline"
              size="sm"
              asChild
            >
              <a href="/meals">View All Meals</a>
            </Button>
          </div>
        )}
      </CardContent>
      
      <AddMealDialog 
        open={isAddMealOpen} 
        onOpenChange={setIsAddMealOpen} 
        date={date}
      />
    </Card>
  );
}
