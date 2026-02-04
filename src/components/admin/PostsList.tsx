import { format } from "date-fns";
import { Eye, EyeOff, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

interface PostsListProps {
  posts: BlogPost[];
  selectedId: string | null;
  onSelect: (post: BlogPost) => void;
  onTogglePublish: (id: string, published: boolean) => void;
  onDelete: (id: string) => void;
}

export function PostsList({ posts, selectedId, onSelect, onTogglePublish, onDelete }: PostsListProps) {
  if (posts.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-6">
        <p className="text-sm text-muted-foreground text-center">
          No drafts yet.<br />Create your first post.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {posts.map((post) => (
        <div
          key={post.id}
          onClick={() => onSelect(post)}
          className={cn(
            "group px-4 py-3 border-b border-border cursor-pointer transition-colors",
            selectedId === post.id 
              ? "bg-muted" 
              : "hover:bg-muted/50"
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h3 className={cn(
                "text-sm font-medium truncate",
                !post.title && "text-muted-foreground italic"
              )}>
                {post.title || "Untitled"}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5 truncate">
                {post.description || "No description"}
              </p>
              <div className="flex items-center gap-2 mt-1.5">
                <span className={cn(
                  "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium",
                  post.published 
                    ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                    : "bg-muted text-muted-foreground"
                )}>
                  {post.published ? "Published" : "Draft"}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {format(new Date(post.updated_at || post.created_at), "MMM d")}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7"
                onClick={(e) => {
                  e.stopPropagation();
                  onTogglePublish(post.id, !post.published);
                }}
              >
                {post.published ? (
                  <EyeOff className="w-3.5 h-3.5" />
                ) : (
                  <Eye className="w-3.5 h-3.5" />
                )}
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-destructive hover:text-destructive"
                onClick={(e) => {
                  e.stopPropagation();
                  if (confirm("Delete this post?")) {
                    onDelete(post.id);
                  }
                }}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
