import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { useQuery } from "@tanstack/react-query";
import { BlogCard } from "@/components/blog/blog-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Search } from "lucide-react";

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const { data: blogs, isLoading } = useQuery({
    queryKey: ["/api/blogs"],
  });
  
  const filteredBlogs = blogs
    ? blogs.filter((blog: any) => 
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];
  
  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pb-5 border-b border-border mb-8">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl font-bold leading-7 text-foreground sm:text-3xl">
                Hypertrophy & Muscle Gain Blog
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Expert articles to help you maximize your gains and optimize your fitness journey
              </p>
            </div>
            <div className="mt-4 flex md:mt-0 md:ml-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-muted-foreground" />
                </div>
                <Input
                  type="search"
                  placeholder="Search articles..."
                  className="pl-10 w-full md:w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
        
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : filteredBlogs.length > 0 ? (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filteredBlogs.map((blog: any) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium">No articles found</h3>
            <p className="text-muted-foreground mt-2">
              Try adjusting your search or check back later for new content.
            </p>
            {searchQuery && (
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => setSearchQuery("")}
              >
                Clear Search
              </Button>
            )}
          </div>
        )}
        
        <div className="mt-12 bg-card rounded-lg shadow-lg overflow-hidden">
          <div className="px-4 py-5 sm:px-6 border-b border-border">
            <h3 className="text-lg font-medium text-card-foreground">Subscribe to Updates</h3>
            <p className="mt-1 text-sm text-muted-foreground">Get notified when we publish new articles</p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            <div className="sm:flex sm:items-center">
              <div className="w-full sm:max-w-xs">
                <label htmlFor="email" className="sr-only">Email</label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="block w-full"
                />
              </div>
              <Button className="mt-3 w-full sm:mt-0 sm:ml-3 sm:w-auto">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
