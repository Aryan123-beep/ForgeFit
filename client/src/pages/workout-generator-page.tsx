import { MainLayout } from "@/components/layout/main-layout";
import { WorkoutPlanForm } from "@/components/workouts/workout-plan-form";
import { WorkoutPlanDisplay } from "@/components/workouts/workout-plan-display";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Download, Printer, Save } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function WorkoutGeneratorPage() {
  const [activeTab, setActiveTab] = useState("generator");
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-5 border-b border-border mb-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-foreground sm:text-3xl">
                Workout Plan Generator
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Create a personalized workout routine based on your goals and experience level
              </p>
            </div>
          </div>
        </div>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="generator">Create New Plan</TabsTrigger>
            <TabsTrigger value="saved">Saved Plans</TabsTrigger>
          </TabsList>
          
          <TabsContent value="generator" className="pt-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              <div className="md:col-span-2">
                <div className="bg-card rounded-lg shadow-lg overflow-hidden">
                  <div className="px-4 py-5 sm:px-6 border-b border-border">
                    <h3 className="text-lg font-medium text-card-foreground">Workout Parameters</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Customize your workout plan</p>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <WorkoutPlanForm fullWidth={true} />
                  </div>
                </div>
              </div>
              
              <div className="md:col-span-3">
                <div className="bg-card rounded-lg shadow-lg overflow-hidden">
                  <div className="px-4 py-5 sm:px-6 border-b border-border flex justify-between items-center">
                    <div>
                      <h3 className="text-lg font-medium text-card-foreground">5-Day Split (Hypertrophy)</h3>
                      <p className="mt-1 text-sm text-muted-foreground">Your personalized workout plan</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">
                        <Printer className="h-4 w-4 mr-2" /> Print
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" /> Export
                      </Button>
                      <Button size="sm">
                        <Save className="h-4 w-4 mr-2" /> Save
                      </Button>
                    </div>
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <WorkoutPlanDisplay fullWidth={true} />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-10 bg-card rounded-lg shadow-lg overflow-hidden">
              <div className="px-4 py-5 sm:px-6 border-b border-border">
                <h3 className="text-lg font-medium text-card-foreground">Training Guidelines</h3>
                <p className="mt-1 text-sm text-muted-foreground">How to get the most out of your workout plan</p>
              </div>
              <div className="px-4 py-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="text-md font-medium text-card-foreground mb-2">Progressive Overload</h4>
                  <p className="text-sm text-muted-foreground">
                    Gradually increase weight, reps, or sets over time to continue making gains. Aim to beat
                    your previous workout performance in some way, either by adding weight, doing more reps,
                    or reducing rest time.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-md font-medium text-card-foreground mb-2">Rest & Recovery</h4>
                  <p className="text-sm text-muted-foreground">
                    Allow each muscle group 48-72 hours to recover between workouts. Ensure you're getting
                    7-9 hours of quality sleep and properly fueling your body with adequate nutrition to
                    support recovery and growth.
                  </p>
                </div>
                
                <div>
                  <h4 className="text-md font-medium text-card-foreground mb-2">Proper Form</h4>
                  <p className="text-sm text-muted-foreground">
                    Focus on proper technique and full range of motion rather than lifting heavier weights
                    with poor form. Consider working with a trainer initially to learn correct movement patterns
                    and reduce injury risk.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="saved" className="pt-6">
            <div className="bg-card rounded-lg shadow-lg overflow-hidden">
              <div className="px-4 py-5 sm:px-6 border-b border-border">
                <h3 className="text-lg font-medium text-card-foreground">Saved Workout Plans</h3>
                <p className="mt-1 text-sm text-muted-foreground">Access your previously created workout routines</p>
              </div>
              <div className="px-4 py-5 sm:p-6">
                <div className="text-center py-12 text-muted-foreground">
                  <p>You don't have any saved workout plans yet.</p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => setActiveTab("generator")}
                  >
                    Create Your First Plan
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
