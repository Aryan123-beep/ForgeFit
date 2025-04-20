import { users, type User, type InsertUser, type UpdateUser, type Meal, type InsertMeal, type MealItem, type InsertMealItem, type WaterIntake, type InsertWaterIntake, type Workout, type InsertWorkout, type WorkoutExercise, type InsertWorkoutExercise, type ExerciseProgress, type InsertExerciseProgress, type Blog, type InsertBlog } from "@shared/schema";
import session from "express-session";
import createMemoryStore from "memorystore";

const MemoryStore = createMemoryStore(session);

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: number, userData: Partial<UpdateUser>): Promise<User | undefined>;
  
  getMealsByUserId(userId: number, date?: string): Promise<Meal[]>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  getMealById(id: number): Promise<Meal | undefined>;
  deleteMeal(id: number): Promise<boolean>;
  
  getMealItemsByMealId(mealId: number): Promise<MealItem[]>;
  createMealItem(mealItem: InsertMealItem): Promise<MealItem>;
  
  getWaterIntakeByUserIdAndDate(userId: number, date: string): Promise<WaterIntake[]>;
  createWaterIntake(waterIntake: InsertWaterIntake): Promise<WaterIntake>;
  
  getWorkoutsByUserId(userId: number): Promise<Workout[]>;
  getWorkoutById(id: number): Promise<Workout | undefined>;
  createWorkout(workout: InsertWorkout): Promise<Workout>;
  updateWorkout(id: number, workout: Partial<Workout>): Promise<Workout | undefined>;
  deleteWorkout(id: number): Promise<boolean>;
  
  getWorkoutExercisesByWorkoutId(workoutId: number): Promise<WorkoutExercise[]>;
  createWorkoutExercise(workoutExercise: InsertWorkoutExercise): Promise<WorkoutExercise>;
  
  getExerciseProgressByUserId(userId: number, exerciseName?: string): Promise<ExerciseProgress[]>;
  createExerciseProgress(progress: InsertExerciseProgress): Promise<ExerciseProgress>;
  
  getAllBlogs(): Promise<Blog[]>;
  getBlogById(id: number): Promise<Blog | undefined>;
  createBlog(blog: InsertBlog): Promise<Blog>;
  
  sessionStore: session.SessionStore;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private meals: Map<number, Meal>;
  private mealItems: Map<number, MealItem>;
  private waterIntakes: Map<number, WaterIntake>;
  private workouts: Map<number, Workout>;
  private workoutExercises: Map<number, WorkoutExercise>;
  private exerciseProgresses: Map<number, ExerciseProgress>;
  private blogs: Map<number, Blog>;
  
  currentId: number;
  currentMealId: number;
  currentMealItemId: number;
  currentWaterIntakeId: number;
  currentWorkoutId: number;
  currentWorkoutExerciseId: number;
  currentExerciseProgressId: number;
  currentBlogId: number;
  
  sessionStore: session.SessionStore;

  constructor() {
    this.users = new Map();
    this.meals = new Map();
    this.mealItems = new Map();
    this.waterIntakes = new Map();
    this.workouts = new Map();
    this.workoutExercises = new Map();
    this.exerciseProgresses = new Map();
    this.blogs = new Map();
    
    this.currentId = 1;
    this.currentMealId = 1;
    this.currentMealItemId = 1;
    this.currentWaterIntakeId = 1;
    this.currentWorkoutId = 1;
    this.currentWorkoutExerciseId = 1;
    this.currentExerciseProgressId = 1;
    this.currentBlogId = 1;
    
    this.sessionStore = new MemoryStore({
      checkPeriod: 86400000, // prune expired entries every 24h
    });
    
    // Seed some blog posts
    this.seedBlogs();
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id } as User;
    this.users.set(id, user);
    return user;
  }
  
  async updateUser(id: number, userData: Partial<UpdateUser>): Promise<User | undefined> {
    const user = await this.getUser(id);
    if (!user) return undefined;
    
    const updatedUser = { ...user, ...userData };
    this.users.set(id, updatedUser);
    return updatedUser;
  }
  
  async getMealsByUserId(userId: number, date?: string): Promise<Meal[]> {
    return Array.from(this.meals.values()).filter(
      (meal) => meal.userId === userId && (!date || meal.date === date)
    );
  }
  
  async createMeal(meal: InsertMeal): Promise<Meal> {
    const id = this.currentMealId++;
    const newMeal: Meal = { ...meal, id, createdAt: new Date() };
    this.meals.set(id, newMeal);
    return newMeal;
  }
  
  async getMealById(id: number): Promise<Meal | undefined> {
    return this.meals.get(id);
  }
  
  async deleteMeal(id: number): Promise<boolean> {
    return this.meals.delete(id);
  }
  
  async getMealItemsByMealId(mealId: number): Promise<MealItem[]> {
    return Array.from(this.mealItems.values()).filter(
      (item) => item.mealId === mealId
    );
  }
  
  async createMealItem(mealItem: InsertMealItem): Promise<MealItem> {
    const id = this.currentMealItemId++;
    const newMealItem: MealItem = { ...mealItem, id, createdAt: new Date() };
    this.mealItems.set(id, newMealItem);
    return newMealItem;
  }
  
  async getWaterIntakeByUserIdAndDate(userId: number, date: string): Promise<WaterIntake[]> {
    return Array.from(this.waterIntakes.values()).filter(
      (intake) => intake.userId === userId && intake.date === date
    );
  }
  
  async createWaterIntake(waterIntake: InsertWaterIntake): Promise<WaterIntake> {
    const id = this.currentWaterIntakeId++;
    const newWaterIntake: WaterIntake = { ...waterIntake, id, createdAt: new Date() };
    this.waterIntakes.set(id, newWaterIntake);
    return newWaterIntake;
  }
  
  async getWorkoutsByUserId(userId: number): Promise<Workout[]> {
    return Array.from(this.workouts.values()).filter(
      (workout) => workout.userId === userId
    );
  }
  
  async getWorkoutById(id: number): Promise<Workout | undefined> {
    return this.workouts.get(id);
  }
  
  async createWorkout(workout: InsertWorkout): Promise<Workout> {
    const id = this.currentWorkoutId++;
    const newWorkout: Workout = { ...workout, id, createdAt: new Date() };
    this.workouts.set(id, newWorkout);
    return newWorkout;
  }
  
  async updateWorkout(id: number, workout: Partial<Workout>): Promise<Workout | undefined> {
    const existingWorkout = await this.getWorkoutById(id);
    if (!existingWorkout) return undefined;
    
    const updatedWorkout = { ...existingWorkout, ...workout };
    this.workouts.set(id, updatedWorkout);
    return updatedWorkout;
  }
  
  async deleteWorkout(id: number): Promise<boolean> {
    return this.workouts.delete(id);
  }
  
  async getWorkoutExercisesByWorkoutId(workoutId: number): Promise<WorkoutExercise[]> {
    return Array.from(this.workoutExercises.values()).filter(
      (exercise) => exercise.workoutId === workoutId
    );
  }
  
  async createWorkoutExercise(workoutExercise: InsertWorkoutExercise): Promise<WorkoutExercise> {
    const id = this.currentWorkoutExerciseId++;
    const newWorkoutExercise: WorkoutExercise = { ...workoutExercise, id, createdAt: new Date() };
    this.workoutExercises.set(id, newWorkoutExercise);
    return newWorkoutExercise;
  }
  
  async getExerciseProgressByUserId(userId: number, exerciseName?: string): Promise<ExerciseProgress[]> {
    return Array.from(this.exerciseProgresses.values()).filter(
      (progress) => progress.userId === userId && (!exerciseName || progress.exerciseName === exerciseName)
    );
  }
  
  async createExerciseProgress(progress: InsertExerciseProgress): Promise<ExerciseProgress> {
    const id = this.currentExerciseProgressId++;
    const newProgress: ExerciseProgress = { ...progress, id, createdAt: new Date() };
    this.exerciseProgresses.set(id, newProgress);
    return newProgress;
  }
  
  async getAllBlogs(): Promise<Blog[]> {
    return Array.from(this.blogs.values());
  }
  
  async getBlogById(id: number): Promise<Blog | undefined> {
    return this.blogs.get(id);
  }
  
  async createBlog(blog: InsertBlog): Promise<Blog> {
    const id = this.currentBlogId++;
    const newBlog: Blog = { ...blog, id, createdAt: new Date() };
    this.blogs.set(id, newBlog);
    return newBlog;
  }
  
  private seedBlogs() {
    const blogs: InsertBlog[] = [
      {
        title: "Progressive Overload: The Key to Building Muscle",
        content: "Progressive overload is the gradual increase of stress placed upon the body during exercise training. It's a principle that states that in order for a muscle to grow, strength to be gained, or for any similar improvement to occur, the human body must be forced to adapt to a tension that is beyond what it has previously experienced...",
        excerpt: "Learn how to properly implement progressive overload to continuously stimulate muscle growth and avoid plateaus.",
        imageUrl: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        authorName: "Mike Johnson",
        authorRole: "Fitness Coach",
        authorImageUrl: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        publishDate: new Date().toISOString().split('T')[0],
      },
      {
        title: "Nutrition Timing for Optimal Muscle Growth",
        content: "Nutrient timing involves eating foods at strategic times in order to achieve certain outcomes. For muscle growth, the timing of protein and carbohydrate consumption is particularly important. By strategically consuming these nutrients around your workout, you can optimize muscle protein synthesis...",
        excerpt: "Discover how to structure your meals throughout the day to maximize protein synthesis and fuel your workouts.",
        imageUrl: "https://images.unsplash.com/photo-1532029837206-abbe2b7620e3?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        authorName: "Sarah Davis",
        authorRole: "Nutritionist",
        authorImageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        publishDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      },
      {
        title: "Rest and Recovery: The Forgotten Muscle Builder",
        content: "Recovery is not just about rest days, but encompasses a range of practices including sleep, nutrition, hydration, and stress management. When you work out, you're actually creating micro-tears in your muscle fibers. It's during the recovery period that your body repairs these tears, leading to muscle growth...",
        excerpt: "Why proper recovery is just as important as your training sessions for building muscle and improving performance.",
        imageUrl: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&h=400&q=80",
        authorName: "David Chen",
        authorRole: "Sports Therapist",
        authorImageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
        publishDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      }
    ];
    
    blogs.forEach(blog => {
      this.createBlog(blog);
    });
  }
}

export const storage = new MemStorage();
