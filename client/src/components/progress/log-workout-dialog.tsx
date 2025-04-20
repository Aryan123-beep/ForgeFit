import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

interface LogWorkoutDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Exercise {
  id: string;
  name: string;
  sets: number;
  reps: string;
  weight: number;
}

export function LogWorkoutDialog({ open, onOpenChange }: LogWorkoutDialogProps) {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  
  // Form state
  const [workoutName, setWorkoutName] = useState("");
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [duration, setDuration] = useState<number | undefined>(undefined);
  const [completed, setCompleted] = useState(true);
  const [notes, setNotes] = useState("");
  
  // New exercise state
  const [newExerciseName, setNewExerciseName] = useState("");
  const [newExerciseSets, setNewExerciseSets] = useState<number | undefined>(undefined);
  const [newExerciseReps, setNewExerciseReps] = useState("");
  const [newExerciseWeight, setNewExerciseWeight] = useState<number | undefined>(undefined);
  
  const resetForm = () => {
    setWorkoutName("");
    setExercises([]);
    setDuration(undefined);
    setCompleted(true);
    setNotes("");
    setNewExerciseName("");
    setNewExerciseSets(undefined);
    setNewExerciseReps("");
    setNewExerciseWeight(undefined);
  };
  
  const handleAddExercise = () => {
    if (!newExerciseName || !newExerciseSets || !newExerciseReps) return;
    
    const newExercise: Exercise = {
      id: Date.now().toString(),
      name: newExerciseName,
      sets: newExerciseSets,
      reps: newExerciseReps,
      weight: newExerciseWeight || 0
    };
    
    setExercises([...exercises, newExercise]);
    
    // Reset form fields
    setNewExerciseName("");
    setNewExerciseSets(undefined);
    setNewExerciseReps("");
    setNewExerciseWeight(undefined);
  };
  
  const handleRemoveExercise = (id: string) => {
    setExercises(exercises.filter(ex => ex.id !== id));
  };
  
  const handleSubmit = () => {
    if (!workoutName || exercises.length === 0) {
      toast({
        title: "Incomplete form",
        description: "Please add a workout name and at least one exercise.",
        variant: "destructive"
      });
      return;
    }
    
    // In a real app, this would call an API to save the workout
    setIsSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      const workoutData = {
        name: workoutName,
        date: format(new Date(), 'yyyy-MM-dd'),
        duration,
        completed,
        notes,
        exercises: exercises.map(ex => ({
          name: ex.name,
          sets: ex.sets,
          reps: ex.reps,
          weight: ex.weight
        }))
      };
      
      console.log("Saving workout:", workoutData);
      
      setIsSaving(false);
      resetForm();
      onOpenChange(false);
      
      toast({
        title: "Workout logged",
        description: "Your workout has been successfully added to your log."
      });
    }, 1500);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md md:max-w-xl">
        <DialogHeader>
          <DialogTitle>Log Workout</DialogTitle>
          <DialogDescription>
            Record your workout details for tracking progress
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="workout-name">Workout Name</Label>
              <Input
                id="workout-name"
                placeholder="e.g., Chest Day, Leg Workout, etc."
                value={workoutName}
                onChange={(e) => setWorkoutName(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                placeholder="60"
                value={duration === undefined ? "" : duration}
                onChange={(e) => setDuration(e.target.value ? Number(e.target.value) : undefined)}
              />
            </div>
          </div>
          
          <div className="border-t border-border pt-4">
            <div className="flex justify-between items-center mb-2">
              <Label>Exercises</Label>
              <span className="text-xs text-muted-foreground">{exercises.length} exercises added</span>
            </div>
            
            <div className="mt-2 space-y-2">
              {exercises.map((exercise) => (
                <div key={exercise.id} className="flex items-center justify-between bg-muted p-2 rounded-md">
                  <div>
                    <p className="text-sm font-medium">{exercise.name}</p>
                    <div className="text-xs text-muted-foreground mt-1">
                      <span>{exercise.sets} sets</span>
                      <span className="mx-1">×</span>
                      <span>{exercise.reps} reps</span>
                      {exercise.weight > 0 && (
                        <span className="ml-2">@ {exercise.weight} kg</span>
                      )}
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleRemoveExercise(exercise.id)}
                  >
                    <Trash2 size={16} className="text-muted-foreground" />
                  </Button>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-3">
              <div className="col-span-2">
                <Input
                  placeholder="Exercise name"
                  value={newExerciseName}
                  onChange={(e) => setNewExerciseName(e.target.value)}
                />
              </div>
              <div>
                <Input
                  type="number"
                  placeholder="Sets"
                  value={newExerciseSets === undefined ? "" : newExerciseSets}
                  onChange={(e) => setNewExerciseSets(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div>
                <Input
                  placeholder="Reps (e.g. 8-10)"
                  value={newExerciseReps}
                  onChange={(e) => setNewExerciseReps(e.target.value)}
                />
              </div>
              <div>
                <Input
                  type="number"
                  placeholder="Weight (kg)"
                  value={newExerciseWeight === undefined ? "" : newExerciseWeight}
                  onChange={(e) => setNewExerciseWeight(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="col-span-full mt-1">
                <Button 
                  type="button" 
                  variant="outline"
                  onClick={handleAddExercise}
                  disabled={!newExerciseName || !newExerciseSets || !newExerciseReps}
                  className="w-full"
                >
                  <Plus size={16} className="mr-1" /> Add Exercise
                </Button>
              </div>
            </div>
          </div>
          
          <div className="mt-2 pt-4 border-t border-border">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Input
              id="notes"
              placeholder="Any additional notes about your workout"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          
          <div className="flex items-center space-x-2 mt-2">
            <Checkbox 
              id="completed" 
              checked={completed}
              onCheckedChange={(checked) => setCompleted(checked as boolean)}
            />
            <Label htmlFor="completed">Mark as completed</Label>
          </div>
        </div>
        
        <DialogFooter>
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!workoutName || exercises.length === 0 || isSaving}
          >
            {isSaving ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Workout"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
