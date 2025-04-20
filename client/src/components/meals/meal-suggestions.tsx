import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Clock, Flame, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Sample data for meal suggestions
const SAMPLE_MEALS = [
  {
    id: 1,
    name: "Grilled Chicken Salad",
    calories: 320,
    cookTime: 20,
    ingredients: ["Chicken", "Lettuce", "Tomato"],
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    id: 2,
    name: "Chicken Stir Fry",
    calories: 410,
    cookTime: 25,
    ingredients: ["Chicken", "Broccoli", "Rice"],
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    id: 3,
    name: "Protein Smoothie Bowl",
    calories: 380,
    cookTime: 10,
    ingredients: ["Protein", "Banana", "Berries"],
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
  },
  {
    id: 4,
    name: "Salmon with Quinoa",
    calories: 450,
    cookTime: 30,
    ingredients: ["Salmon", "Quinoa", "Asparagus"],
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
  }
];

export function MealSuggestions() {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [meals, setMeals] = useState(SAMPLE_MEALS);
  
  // Filter meals based on search query
  const filteredMeals = searchQuery 
    ? meals.filter(meal => 
        meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meal.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : meals;
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery) return;
    
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      // Filter meals based on the search query
      const results = SAMPLE_MEALS.filter(meal => 
        meal.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        meal.ingredients.some(ingredient => 
          ingredient.toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
      setMeals(results.length ? results : SAMPLE_MEALS);
      setLoading(false);
    }, 1000);
  };
  
  return (
    <Card>
      <CardHeader>
        <CardTitle>Smart Meal Suggestions</CardTitle>
        <CardDescription>Find meals based on your available ingredients</CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <form onSubmit={handleSearch} className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Type ingredients (e.g., chicken, rice, broccoli)"
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </form>
        
        <div className="space-y-3 max-h-[350px] overflow-y-auto">
          {loading ? (
            <div className="flex justify-center items-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-primary" />
            </div>
          ) : filteredMeals.length > 0 ? (
            filteredMeals.map((meal) => (
              <div 
                key={meal.id} 
                className="bg-muted rounded-lg overflow-hidden group hover:bg-muted/80 transition-colors cursor-pointer"
              >
                <div className="flex">
                  <div className="flex-shrink-0">
                    <img 
                      src={meal.image} 
                      alt={meal.name} 
                      className="h-24 w-24 object-cover"
                    />
                  </div>
                  <div className="flex-1 p-3">
                    <h4 className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {meal.name}
                    </h4>
                    <div className="mt-1 flex items-center text-xs text-muted-foreground">
                      <span className="flex items-center">
                        <Flame className="h-3 w-3 text-red-500 mr-1" /> {meal.calories} kcal
                      </span>
                      <span className="ml-3 flex items-center">
                        <Clock className="h-3 w-3 text-blue-500 mr-1" /> {meal.cookTime} min
                      </span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {meal.ingredients.map((ingredient, idx) => (
                        <Badge 
                          key={idx} 
                          variant="outline" 
                          className="bg-green-500/20 text-green-400 hover:bg-green-500/30"
                        >
                          {ingredient}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground mb-2">No meals found with those ingredients</p>
              <Button 
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setMeals(SAMPLE_MEALS);
                }}
              >
                Clear Search
              </Button>
            </div>
          )}
          
          <div className="mt-4 flex justify-center">
            <Button size="sm" className="gap-2">
              View More Suggestions <ExternalLink size={14} />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
