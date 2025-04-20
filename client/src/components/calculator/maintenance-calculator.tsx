import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

interface MaintenanceCalculatorProps {
  fullPage?: boolean;
}

const calculatorFormSchema = z.object({
  gender: z.enum(["male", "female", "other"]),
  age: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0 && Number(val) < 120, {
    message: "Please enter a valid age between 1 and 120",
  }),
  weight: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Please enter a valid weight",
  }),
  height: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Please enter a valid height",
  }),
  activityLevel: z.string()
});

export function MaintenanceCalculator({ fullPage = false }: MaintenanceCalculatorProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [calculationResults, setCalculationResults] = useState<{
    maintenance: number;
    weightLoss: number;
    weightGain: number;
  } | null>(null);

  const form = useForm<z.infer<typeof calculatorFormSchema>>({
    resolver: zodResolver(calculatorFormSchema),
    defaultValues: {
      gender: user?.gender as "male" | "female" | "other" || "male",
      age: user?.age?.toString() || "",
      weight: user?.weight?.toString() || "",
      height: user?.height?.toString() || "",
      activityLevel: user?.activityLevel || "moderate"
    },
  });

  const saveResultsMutation = useMutation({
    mutationFn: async (results: {
      maintenanceCalories: number;
      weightLossCalories: number;
      weightGainCalories: number;
      gender: string;
      age: number;
      weight: number;
      height: number;
      activityLevel: string;
    }) => {
      await apiRequest("PUT", `/api/user/${user?.id}`, results);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      toast({
        title: "Results saved",
        description: "Your calculation results have been saved to your profile.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to save results",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const onSubmit = (values: z.infer<typeof calculatorFormSchema>) => {
    // Convert strings to numbers
    const age = Number(values.age);
    const weight = Number(values.weight);
    const height = Number(values.height);
    
    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr;
    if (values.gender === "male") {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Apply activity multiplier
    let activityMultiplier;
    switch (values.activityLevel) {
      case "sedentary":
        activityMultiplier = 1.2;
        break;
      case "light":
        activityMultiplier = 1.375;
        break;
      case "moderate":
        activityMultiplier = 1.55;
        break;
      case "active":
        activityMultiplier = 1.725;
        break;
      case "veryActive":
        activityMultiplier = 1.9;
        break;
      default:
        activityMultiplier = 1.55; // Default to moderate
    }
    
    const maintenanceCalories = Math.round(bmr * activityMultiplier);
    const weightLossCalories = Math.round(maintenanceCalories - 500);
    const weightGainCalories = Math.round(maintenanceCalories + 500);
    
    setCalculationResults({
      maintenance: maintenanceCalories,
      weightLoss: weightLossCalories,
      weightGain: weightGainCalories
    });
    
    // Save results to user profile if logged in
    if (user) {
      saveResultsMutation.mutate({
        maintenanceCalories,
        weightLossCalories,
        weightGainCalories,
        gender: values.gender,
        age,
        weight,
        height,
        activityLevel: values.activityLevel
      });
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border">
        <CardTitle>Maintenance Calories Calculator</CardTitle>
        <CardDescription>Calculate your daily caloric needs</CardDescription>
      </CardHeader>
      <CardContent className={`${fullPage ? 'py-6' : 'py-5'} px-6`}>
        <div className="space-y-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="flex space-x-4">
                <div className="w-1/2">
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <Select 
                          onValueChange={field.onChange} 
                          defaultValue={field.value}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/2">
                  <FormField
                    control={form.control}
                    name="age"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Age</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="25" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              
              <div className="flex space-x-4">
                <div className="w-1/2">
                  <FormField
                    control={form.control}
                    name="weight"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Weight (kg)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="75" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="w-1/2">
                  <FormField
                    control={form.control}
                    name="height"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Height (cm)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="175" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              
              <div>
                <FormField
                  control={form.control}
                  name="activityLevel"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Activity Level</FormLabel>
                      <Select 
                        onValueChange={field.onChange} 
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select activity level" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="sedentary">Sedentary (office job)</SelectItem>
                          <SelectItem value="light">Light Exercise (1-2 days/week)</SelectItem>
                          <SelectItem value="moderate">Moderate Exercise (3-5 days/week)</SelectItem>
                          <SelectItem value="active">Heavy Exercise (6-7 days/week)</SelectItem>
                          <SelectItem value="veryActive">Athlete (2x per day)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              
              <div>
                <Button type="submit" className="w-full" disabled={saveResultsMutation.isPending}>
                  {saveResultsMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Calculating...
                    </>
                  ) : (
                    "Calculate"
                  )}
                </Button>
              </div>
            </form>
          </Form>
          
          {calculationResults && (
            <div className="bg-background rounded-lg p-4 mt-4">
              <h4 className="text-sm font-medium text-foreground mb-3">Results</h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-card p-3 rounded-lg text-center">
                  <span className="block text-xs text-muted-foreground">Maintenance</span>
                  <span className="block text-lg font-semibold text-primary">{calculationResults.maintenance}</span>
                  <span className="block text-xs text-muted-foreground">calories</span>
                </div>
                <div className="bg-card p-3 rounded-lg text-center">
                  <span className="block text-xs text-muted-foreground">Weight Loss</span>
                  <span className="block text-lg font-semibold text-green-500">{calculationResults.weightLoss}</span>
                  <span className="block text-xs text-muted-foreground">calories</span>
                </div>
                <div className="bg-card p-3 rounded-lg text-center">
                  <span className="block text-xs text-muted-foreground">Weight Gain</span>
                  <span className="block text-lg font-semibold text-accent">{calculationResults.weightGain}</span>
                  <span className="block text-xs text-muted-foreground">calories</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
