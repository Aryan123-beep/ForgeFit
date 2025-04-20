import { Droplet, Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface WaterTrackerProps {
  consumed?: number;
  goal?: number;
  date?: string;
  showHeader?: boolean;
}

export function WaterTracker({ 
  consumed: initialConsumed, 
  goal: initialGoal = 3000, 
  date = new Date().toISOString().split('T')[0],
  showHeader = true
}: WaterTrackerProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Fetch water intake data if not provided
  const { data, isLoading } = useQuery({
    queryKey: ["/api/water-intake", { date }],
    enabled: initialConsumed === undefined,
  });
  
  const consumed = initialConsumed !== undefined ? initialConsumed : (data?.total || 0);
  const goal = initialGoal;
  
  // Calculate progress percentage
  const percentage = Math.min(Math.round((consumed / goal) * 100), 100);
  
  // Generate glass indicators
  const totalGlasses = 8;
  const filledGlasses = Math.round((consumed / goal) * totalGlasses);
  
  // Add water mutation
  const addWaterMutation = useMutation({
    mutationFn: async (amount: number) => {
      await apiRequest("POST", "/api/water-intake", {
        amount,
        date,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/water-intake"] });
      toast({
        title: "Water intake updated",
        description: "Your water intake has been successfully recorded.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to update water intake",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  
  // Handle adding/removing water
  const handleAddWater = (amount: number) => {
    addWaterMutation.mutate(amount);
  };
  
  return (
    <div className="bg-card rounded-lg shadow overflow-hidden">
      {showHeader && (
        <div className="px-4 py-5 sm:px-6 border-b border-border">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-medium text-card-foreground">Water Intake</h3>
              <p className="mt-1 text-sm text-muted-foreground">Track your daily hydration</p>
            </div>
          </div>
        </div>
      )}
      
      <div className="px-4 py-4 sm:px-6">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Water Intake
          </div>
          <div className="flex items-center space-x-1">
            <Button 
              variant="outline" 
              size="icon" 
              className="h-6 w-6 rounded-full bg-blue-500/20 text-blue-400 hover:bg-blue-500/30"
              onClick={() => handleAddWater(250)}
              disabled={addWaterMutation.isPending}
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="h-6 w-6 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30"
              onClick={() => handleAddWater(-250)}
              disabled={addWaterMutation.isPending || consumed <= 0}
            >
              <Minus className="h-4 w-4" />
            </Button>
          </div>
        </div>
        
        <div className="mt-2 flex items-center">
          <div className="flex-1">
            <div className="relative pt-1">
              <div className="overflow-hidden h-2 text-xs flex rounded bg-blue-500/20">
                <div 
                  className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-500 transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
            </div>
          </div>
          <div className="ml-3 text-sm font-medium text-card-foreground">
            {(consumed / 1000).toFixed(1)}L / {(goal / 1000).toFixed(1)}L
          </div>
        </div>
        
        <div className="mt-2 flex justify-center">
          <div className="flex space-x-1">
            {Array.from({ length: totalGlasses }).map((_, index) => (
              <div
                key={index}
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  index < filledGlasses
                    ? "bg-blue-500 text-white"
                    : "bg-blue-500/20 text-blue-400"
                }`}
              >
                <Droplet className="h-4 w-4" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
