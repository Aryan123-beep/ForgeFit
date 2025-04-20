import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./auth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Set up auth routes
  setupAuth(app);

  // User routes
  app.put("/api/user/:id", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const userId = parseInt(req.params.id);
      if (req.user?.id !== userId) return res.status(403).send("Forbidden");
      
      const updatedUser = await storage.updateUser(userId, req.body);
      if (!updatedUser) return res.status(404).send("User not found");
      
      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  });

  // Meal routes
  app.get("/api/meals", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const date = req.query.date as string | undefined;
      const meals = await storage.getMealsByUserId(req.user.id, date);
      
      // Get meal items for each meal
      const mealsWithItems = await Promise.all(
        meals.map(async (meal) => {
          const items = await storage.getMealItemsByMealId(meal.id);
          return { ...meal, items };
        })
      );
      
      res.json(mealsWithItems);
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/meals", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const meal = await storage.createMeal({
        ...req.body,
        userId: req.user.id,
      });
      
      // Create meal items if provided
      const items = req.body.items || [];
      const mealItems = await Promise.all(
        items.map((item: any) => 
          storage.createMealItem({
            ...item,
            mealId: meal.id,
          })
        )
      );
      
      res.status(201).json({ ...meal, items: mealItems });
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/meals/:id", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const mealId = parseInt(req.params.id);
      const meal = await storage.getMealById(mealId);
      
      if (!meal) return res.status(404).send("Meal not found");
      if (meal.userId !== req.user.id) return res.status(403).send("Forbidden");
      
      await storage.deleteMeal(mealId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  // Water intake routes
  app.get("/api/water-intake", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const date = req.query.date as string || new Date().toISOString().split('T')[0];
      const waterIntakes = await storage.getWaterIntakeByUserIdAndDate(req.user.id, date);
      
      // Calculate total water intake for the day
      const totalIntake = waterIntakes.reduce((sum, intake) => sum + intake.amount, 0);
      
      res.json({ intakes: waterIntakes, total: totalIntake });
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/water-intake", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const waterIntake = await storage.createWaterIntake({
        ...req.body,
        userId: req.user.id,
      });
      
      res.status(201).json(waterIntake);
    } catch (error) {
      next(error);
    }
  });

  // Workout routes
  app.get("/api/workouts", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const workouts = await storage.getWorkoutsByUserId(req.user.id);
      
      // Get exercises for each workout
      const workoutsWithExercises = await Promise.all(
        workouts.map(async (workout) => {
          const exercises = await storage.getWorkoutExercisesByWorkoutId(workout.id);
          return { ...workout, exercises };
        })
      );
      
      res.json(workoutsWithExercises);
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/workouts", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const workout = await storage.createWorkout({
        ...req.body,
        userId: req.user.id,
      });
      
      // Create workout exercises if provided
      const exercises = req.body.exercises || [];
      const workoutExercises = await Promise.all(
        exercises.map((exercise: any) => 
          storage.createWorkoutExercise({
            ...exercise,
            workoutId: workout.id,
          })
        )
      );
      
      res.status(201).json({ ...workout, exercises: workoutExercises });
    } catch (error) {
      next(error);
    }
  });

  app.put("/api/workouts/:id", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const workoutId = parseInt(req.params.id);
      const workout = await storage.getWorkoutById(workoutId);
      
      if (!workout) return res.status(404).send("Workout not found");
      if (workout.userId !== req.user.id) return res.status(403).send("Forbidden");
      
      const updatedWorkout = await storage.updateWorkout(workoutId, req.body);
      res.json(updatedWorkout);
    } catch (error) {
      next(error);
    }
  });

  app.delete("/api/workouts/:id", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const workoutId = parseInt(req.params.id);
      const workout = await storage.getWorkoutById(workoutId);
      
      if (!workout) return res.status(404).send("Workout not found");
      if (workout.userId !== req.user.id) return res.status(403).send("Forbidden");
      
      await storage.deleteWorkout(workoutId);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  });

  // Exercise progress routes
  app.get("/api/exercise-progress", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const exerciseName = req.query.exercise as string | undefined;
      const progress = await storage.getExerciseProgressByUserId(req.user.id, exerciseName);
      
      res.json(progress);
    } catch (error) {
      next(error);
    }
  });

  app.post("/api/exercise-progress", async (req, res, next) => {
    try {
      if (!req.isAuthenticated()) return res.status(401).send("Unauthorized");
      
      const progress = await storage.createExerciseProgress({
        ...req.body,
        userId: req.user.id,
      });
      
      res.status(201).json(progress);
    } catch (error) {
      next(error);
    }
  });

  // Blog routes
  app.get("/api/blogs", async (req, res, next) => {
    try {
      const blogs = await storage.getAllBlogs();
      res.json(blogs);
    } catch (error) {
      next(error);
    }
  });

  app.get("/api/blogs/:id", async (req, res, next) => {
    try {
      const blogId = parseInt(req.params.id);
      const blog = await storage.getBlogById(blogId);
      
      if (!blog) return res.status(404).send("Blog not found");
      
      res.json(blog);
    } catch (error) {
      next(error);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
