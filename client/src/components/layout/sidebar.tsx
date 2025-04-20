import { Link, useLocation } from "wouter";
import { useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { ForgeFitLogo } from "@/components/icons/forge-fit-logo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  BarChart2, 
  Dumbbell, 
  LineChart, 
  BookOpen, 
  Calculator, 
  LogOut, 
  User,
  Settings,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

const menuItems = [
  {
    icon: Home,
    label: 'Dashboard',
    href: '/'
  },
  {
    icon: BarChart2,
    label: 'Meal Tracker',
    href: '/meals'
  },
  {
    icon: Dumbbell,
    label: 'Workout Generator',
    href: '/workouts'
  },
  {
    icon: LineChart,
    label: 'Progress Tracker',
    href: '/progress'
  },
  {
    icon: BookOpen,
    label: 'Blog',
    href: '/blog'
  },
  {
    icon: Calculator,
    label: 'Calorie Calculator',
    href: '/calculator'
  }
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const [location] = useLocation();
  const { user, logoutMutation } = useAuth();
  const [collapsed, setCollapsed] = useState(false);
  const isMobile = useIsMobile();

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  // On mobile, don't show the sidebar
  if (isMobile) {
    return null;
  }

  return (
    <aside className={cn(
      "h-screen flex flex-col bg-sidebar fixed left-0 border-r border-border transition-all duration-300",
      collapsed ? "w-[70px]" : "w-[250px]",
      className
    )}>
      <div className="flex items-center p-4 h-16 border-b border-border justify-between">
        {!collapsed && (
          <Link href="/" className="flex items-center">
            <ForgeFitLogo className="h-7 w-auto text-primary" />
            <span className="ml-2 font-bold text-sidebar-foreground text-lg">ForgeFit</span>
          </Link>
        )}
        {collapsed && (
          <ForgeFitLogo className="h-7 w-auto text-primary mx-auto" />
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-sidebar-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/20"
          onClick={toggleSidebar}
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="px-2 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center px-3 py-2 rounded-md transition-colors",
                location === item.href
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/20 hover:text-sidebar-accent-foreground",
                collapsed ? "justify-center" : "justify-start"
              )}
            >
              <item.icon size={collapsed ? 20 : 18} className={collapsed ? "" : "mr-3"} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          ))}
        </nav>
      </div>
      
      <div className="p-4 border-t border-border">
        {!collapsed ? (
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="w-8 h-8 rounded-full bg-sidebar-accent/20 flex items-center justify-center">
                <User size={16} className="text-sidebar-foreground" />
              </div>
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                {user?.name || user?.username}
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-sidebar-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/20"
              onClick={() => logoutMutation.mutate()}
            >
              <LogOut size={18} />
            </Button>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3">
            <Button 
              variant="ghost" 
              size="icon"
              className="text-sidebar-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/20"
            >
              <User size={18} />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-sidebar-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent/20"
              onClick={() => logoutMutation.mutate()}
            >
              <LogOut size={18} />
            </Button>
          </div>
        )}
      </div>
    </aside>
  );
}
