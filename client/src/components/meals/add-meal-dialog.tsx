import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Plus, X } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface AddMealDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  date: string;
}

interface MealItem {
  id: string;
  name: string;
  calories: number;
  protein?: number;
  fat?: number;
  carbs?: number;
}

export function AddMealDialog({ open, onOpenChange, date }: AddMealDialogProps) {
  const { toast } = useToast();
  
  // Form state
  const [mealName, setMealName] = useState("");
  const [mealType, setMealType] = useState("breakfast");
  const [mealTime, setMealTime] = useState(getCurrentTime());
  const [totalCalories, setTotalCalories] = useState(0);
  const [items, setItems] = useState<MealItem[]>([]);
  
  // New item form state
  const [newItemName, setNewItemName] = useState("");
  const [newItemCalories, setNewItemCalories] = useState<number | undefined>(undefined);
  const [newItemProtein, setNewItemProtein] = useState<number | undefined>(undefined);
  const [newItemFat, setNewItemFat] = useState<number | undefined>(undefined);
  const [newItemCarbs, setNewItemCarbs] = useState<number | undefined>(undefined);
  
  function getCurrentTime() {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  }
  
  const addMealMutation = useMutation({
    mutationFn: async (mealData: any) => {
      const response = await apiRequest("POST", "/api/meals", mealData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meals"] });
      resetForm();
      onOpenChange(false);
      toast({
        title: "Meal added",
        description: "Your meal has been successfully added to your log.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to add meal",
        description: error.message,
        variant: "destructive",
      });
    },
  });
  
  const resetForm = () => {
    setMealName("");
    setMealType("breakfast");
    setMealTime(getCurrentTime());
    setTotalCalories(0);
    setItems([]);
    setNewItemName("");
    setNewItemCalories(undefined);
    setNewItemProtein(undefined);
    setNewItemFat(undefined);
    setNewItemCarbs(undefined);
  };
  
  const handleAddItem = () => {
    if (!newItemName || !newItemCalories) return;
    
    const newItem: MealItem = {
      id: Date.now().toString(),
      name: newItemName,
      calories: newItemCalories,
      protein: newItemProtein,
      fat: newItemFat,
      carbs: newItemCarbs
    };
    
    setItems([...items, newItem]);
    setTotalCalories(totalCalories + newItemCalories);
    
    // Reset form fields
    setNewItemName("");
    setNewItemCalories(undefined);
    setNewItemProtein(undefined);
    setNewItemFat(undefined);
    setNewItemCarbs(undefined);
  };
  
  const handleRemoveItem = (id: string) => {
    const itemToRemove = items.find(item => item.id === id);
    if (itemToRemove) {
      setTotalCalories(totalCalories - itemToRemove.calories);
      setItems(items.filter(item => item.id !== id));
    }
  };
  
  const handleSubmit = () => {
    // Calculate macro totals
    const protein = items.reduce((total, item) => total + (item.protein || 0), 0);
    const fat = items.reduce((total, item) => total + (item.fat || 0), 0);
    const carbs = items.reduce((total, item) => total + (item.carbs || 0), 0);
    
    const mealData = {
      name: mealName || `${mealType.charAt(0).toUpperCase() + mealType.slice(1)}`,
      mealType,
      calories: totalCalories,
      protein,
      fat,
      carbs,
      date,
      time: mealTime,
      items: items.map(item => ({
        name: item.name,
        calories: item.calories,
        protein: item.protein,
        fat: item.fat,
        carbs: item.carbs
      }))
    };
    
    addMealMutation.mutate(mealData);
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md md:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add Meal</DialogTitle>
          <DialogDescription>
            Record your meal details and nutritional information
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-3 md:col-span-1">
              <Label htmlFor="name">Meal Name</Label>
              <Input
                id="name"
                placeholder="Breakfast, Lunch, etc."
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
              />
            </div>
            <div className="col-span-3 md:col-span-1">
              <Label htmlFor="type">Meal Type</Label>
              <Select value={mealType} onValueChange={setMealType}>
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select meal type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="breakfast">Breakfast</SelectItem>
                  <SelectItem value="lunch">Lunch</SelectItem>
                  <SelectItem value="dinner">Dinner</SelectItem>
                  <SelectItem value="snack">Snack</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="col-span-3 md:col-span-1">
              <Label htmlFor="time">Time</Label>
              <Input
                id="time"
                type="time"
                value={mealTime}
                onChange={(e) => setMealTime(e.target.value)}
              />
            </div>
          </div>
          
          <div className="border-t border-border pt-4">
            <Label>Meal Items</Label>
            
            <div className="mt-2 space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex items-center justify-between bg-muted p-2 rounded-md">
                  <div className="flex-1">
                    <p className="text-sm font-medium">{item.name}</p>
                    <div className="text-xs text-muted-foreground mt-1">
                      <span>{item.calories} kcal</span>
                      {item.protein && <span className="ml-2">{item.protein}g protein</span>}
                      {item.fat && <span className="ml-2">{item.fat}g fat</span>}
                      {item.carbs && <span className="ml-2">{item.carbs}g carbs</span>}
                    </div>
                  </div>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => handleRemoveItem(item.id)}
                  >
                    <X size={16} className="text-muted-foreground" />
                  </Button>
                </div>
              ))}
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2 mt-2">
              <div className="col-span-2 md:col-span-2">
                <Input
                  placeholder="Item name"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                />
              </div>
              <div>
                <Input
                  type="number"
                  placeholder="Calories"
                  value={newItemCalories === undefined ? "" : newItemCalories}
                  onChange={(e) => setNewItemCalories(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="hidden md:block">
                <Input
                  type="number"
                  placeholder="Protein (g)"
                  value={newItemProtein === undefined ? "" : newItemProtein}
                  onChange={(e) => setNewItemProtein(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="hidden md:block">
                <Input
                  type="number"
                  placeholder="Fat (g)"
                  value={newItemFat === undefined ? "" : newItemFat}
                  onChange={(e) => setNewItemFat(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="md:hidden">
                <Input
                  type="number"
                  placeholder="Protein (g)"
                  value={newItemProtein === undefined ? "" : newItemProtein}
                  onChange={(e) => setNewItemProtein(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="md:hidden">
                <Input
                  type="number"
                  placeholder="Fat (g)"
                  value={newItemFat === undefined ? "" : newItemFat}
                  onChange={(e) => setNewItemFat(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="col-span-1">
                <Input
                  type="number"
                  placeholder="Carbs (g)"
                  value={newItemCarbs === undefined ? "" : newItemCarbs}
                  onChange={(e) => setNewItemCarbs(e.target.value ? Number(e.target.value) : undefined)}
                />
              </div>
              <div className="col-span-1">
                <Button 
                  type="button" 
                  onClick={handleAddItem}
                  disabled={!newItemName || !newItemCalories}
                  className="w-full"
                >
                  <Plus size={16} className="mr-1" /> Add
                </Button>
              </div>
            </div>
          </div>
          
          <div className="mt-2 pt-4 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Total Calories:</span>
              <span className="font-semibold">{totalCalories} kcal</span>
            </div>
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
            disabled={totalCalories === 0 || items.length === 0 || addMealMutation.isPending}
          >
            {addMealMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Meal"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
