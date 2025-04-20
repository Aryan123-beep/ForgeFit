import { Navbar } from "./navbar";
import { Sidebar } from "./sidebar";
import { useIsMobile } from "@/hooks/use-mobile";

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const isMobile = useIsMobile();
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <div className="flex">
        <Sidebar />
        <main className={`flex-1 ${!isMobile ? 'ml-[250px]' : ''} pt-16 pb-12`}>
          {children}
        </main>
      </div>
    </div>
  );
}
