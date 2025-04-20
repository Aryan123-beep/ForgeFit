import { Card, CardContent } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import { format, parseISO } from "date-fns";

interface BlogCardProps {
  blog: {
    id: number;
    title: string;
    excerpt: string;
    imageUrl: string;
    publishDate: string;
    authorName: string;
    authorRole: string;
    authorImageUrl: string;
  };
}

export function BlogCard({ blog }: BlogCardProps) {
  // Format the publish date
  const formattedDate = format(
    typeof blog.publishDate === 'string' 
      ? new Date(blog.publishDate) 
      : new Date(), 
    'MMMM d, yyyy'
  );
  
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
      <div className="h-48 w-full overflow-hidden">
        <img 
          src={blog.imageUrl} 
          alt={blog.title} 
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-center text-sm text-muted-foreground mb-1">
          <Calendar className="h-4 w-4 mr-2" />
          {formattedDate}
        </div>
        
        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
          <a href={`/blog/${blog.id}`}>{blog.title}</a>
        </h3>
        
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {blog.excerpt}
        </p>
        
        <div className="mt-4 flex items-center">
          <img 
            className="h-8 w-8 rounded-full object-cover" 
            src={blog.authorImageUrl} 
            alt={blog.authorName}
          />
          <div className="ml-2">
            <p className="text-xs font-medium text-foreground">{blog.authorName}</p>
            <p className="text-xs text-muted-foreground">{blog.authorRole}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
