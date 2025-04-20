import { MainLayout } from "@/components/layout/main-layout";
import { MaintenanceCalculator } from "@/components/calculator/maintenance-calculator";

export default function CalorieCalculatorPage() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">Maintenance Calories Calculator</h1>
          <p className="mt-2 text-muted-foreground">
            Calculate your daily caloric needs based on your personal information and activity level.
            This will help you set appropriate nutrition goals whether you want to lose weight, maintain,
            or gain muscle mass.
          </p>
        </div>
        
        <MaintenanceCalculator fullPage={true} />
        
        <div className="mt-12 bg-card rounded-lg p-6 shadow-md">
          <h2 className="text-xl font-semibold mb-4">Understanding Your Results</h2>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-foreground">Maintenance Calories</h3>
              <p className="text-sm text-muted-foreground">
                This is the estimated number of calories your body needs to maintain your current weight.
                If you consume this amount daily, your weight should remain stable.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-foreground">Weight Loss</h3>
              <p className="text-sm text-muted-foreground">
                To lose weight at a sustainable rate of about 0.5-1 lb per week, consume about 500 calories
                less than your maintenance level. This creates a caloric deficit that forces your body to use
                stored fat for energy.
              </p>
            </div>
            
            <div>
              <h3 className="font-medium text-foreground">Weight Gain</h3>
              <p className="text-sm text-muted-foreground">
                For muscle gain (bulking), consume about 500 calories more than your maintenance level.
                Combined with proper resistance training, this surplus provides the extra energy needed
                to build new muscle tissue.
              </p>
            </div>
            
            <div className="pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> These calculations provide estimates based on population averages.
                Individual metabolic rates can vary. Monitor your weight changes over time and adjust your
                calorie intake accordingly to achieve your desired results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
