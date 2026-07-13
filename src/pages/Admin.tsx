import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Plus, Lock, LogOut, FileText } from "lucide-react";
import { Label } from "@/components/ui/label";
import { PostsList } from "@/components/admin/PostsList";
import { PostEditor } from "@/components/admin/PostEditor";

// Team members for author selection
const authors = [
  { name: "Lavine Hemlani", role: "Chief Executive Officer" },
  { name: "Robert Edwards", role: "Managing Director" },
  { name: "Shreyas Manchanda", role: "Chief Growth Officer" },
  
  { name: "Kirthiga Dhinakaran", role: "Head of Finance" },
  { name: "Samarth Srivastava", role: "Investment Research Associate" },
];

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  featured_image: string | null;
  author_name: string;
  author_role: string | null;
  author_image: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}



export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isSigningIn, setIsSigningIn] = useState(false);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    content: "",
    featured_image: "",
    author_name: authors[0].name,
    author_role: authors[0].role,
    published: false,
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Verify session + admin role
  const verifyAdmin = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setIsAuthenticated(false);
      return false;
    }
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle();
    const ok = !!roles;
    setIsAuthenticated(ok);
    if (!ok) {
      await supabase.auth.signOut();
      setAuthError("This account is not an admin.");
    }
    return ok;
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => {
      verifyAdmin();
    });
    verifyAdmin().finally(() => setIsAuthChecking(false));
    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setIsSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setIsSigningIn(false);
    if (error) {
      setAuthError(error.message);
      return;
    }
    const ok = await verifyAdmin();
    if (!ok) {
      setAuthError("This account is not an admin.");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAuthenticated(false);
  };

  const { data: posts, isLoading } = useQuery({
    queryKey: ["admin-blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("updated_at", { ascending: false });

      if (error) throw error;
      return data as BlogPost[];
    },
    enabled: isAuthenticated,
  });

  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();
  };

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `blog/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("blog-images")
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from("blog-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const createPost = useMutation({
    mutationFn: async (data: typeof formData) => {
      let featuredImageUrl = data.featured_image;

      if (imageFile) {
        setUploading(true);
        featuredImageUrl = await uploadImage(imageFile);
        setUploading(false);
      }

      const selectedAuthor = authors.find((a) => a.name === data.author_name);
      const slug = generateSlug(data.title);

      const { error } = await supabase.from("blog_posts").insert({
        title: data.title,
        slug,
        description: data.description,
        content: data.content,
        featured_image: featuredImageUrl || null,
        author_name: data.author_name,
        author_role: selectedAuthor?.role || null,
        published: data.published,
        published_at: data.published ? new Date().toISOString() : null,
      });

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
      resetForm();
      toast({ title: "Post created" });
    },
    onError: (error) => {
      toast({ title: "Error creating post", description: error.message, variant: "destructive" });
    },
  });

  const updatePost = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: typeof formData }) => {
      let featuredImageUrl = data.featured_image;

      if (imageFile) {
        setUploading(true);
        featuredImageUrl = await uploadImage(imageFile);
        setUploading(false);
      }

      const selectedAuthor = authors.find((a) => a.name === data.author_name);
      const slug = generateSlug(data.title);

      const updateData: Record<string, unknown> = {
        title: data.title,
        slug,
        description: data.description,
        content: data.content,
        featured_image: featuredImageUrl || null,
        author_name: data.author_name,
        author_role: selectedAuthor?.role || null,
        published: data.published,
        updated_at: new Date().toISOString(),
      };

      // Set published_at if publishing for the first time
      const currentPost = posts?.find((p) => p.id === id);
      if (data.published && !currentPost?.published_at) {
        updateData.published_at = new Date().toISOString();
      }

      const { error } = await supabase.from("blog_posts").update(updateData).eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
      resetForm();
      toast({ title: "Post saved" });
    },
    onError: (error) => {
      toast({ title: "Error saving post", description: error.message, variant: "destructive" });
    },
  });

  const deletePost = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
      if (selectedPost) {
        resetForm();
      }
      toast({ title: "Post deleted" });
    },
    onError: (error) => {
      toast({ title: "Error deleting post", description: error.message, variant: "destructive" });
    },
  });

  const togglePublish = useMutation({
    mutationFn: async ({ id, published }: { id: string; published: boolean }) => {
      const updateData: Record<string, unknown> = { published };
      if (published) {
        updateData.published_at = new Date().toISOString();
      }
      const { error } = await supabase.from("blog_posts").update(updateData).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
      queryClient.invalidateQueries({ queryKey: ["blog-posts"] });
    },
  });

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      content: "",
      featured_image: "",
      author_name: authors[0].name,
      author_role: authors[0].role,
      published: false,
    });
    setImageFile(null);
    setSelectedPost(null);
    setIsCreating(false);
  };

  const handleSelectPost = (post: BlogPost) => {
    setSelectedPost(post);
    setIsCreating(false);
    setFormData({
      title: post.title,
      description: post.description,
      content: post.content,
      featured_image: post.featured_image || "",
      author_name: post.author_name,
      author_role: post.author_role || "",
      published: post.published,
    });
    setImageFile(null);
  };

  const handleNewPost = () => {
    resetForm();
    setIsCreating(true);
  };

  const handleSubmit = () => {
    if (selectedPost) {
      updatePost.mutate({ id: selectedPost.id, data: formData });
    } else {
      createPost.mutate(formData);
    }
  };

  const handleFormChange = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  // Login screen
  if (isAuthChecking) {
    return <div className="min-h-screen bg-background flex items-center justify-center"><Skeleton className="h-24 w-64" /></div>;
  }
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-sm"
        >
          <Card className="border-border">
            <CardHeader className="text-center pb-4">
              <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <Lock className="w-5 h-5 text-muted-foreground" />
              </div>
              <CardTitle className="text-xl font-serif font-normal">Admin Access</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    required
                    autoComplete="current-password"
                  />
                  {authError && <p className="text-destructive text-sm mt-2">{authError}</p>}
                </div>
                <Button type="submit" className="w-full" disabled={isSigningIn}>
                  {isSigningIn ? "Signing in…" : "Sign in"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  const showEditor = selectedPost || isCreating;

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <div className="w-72 border-r border-border flex flex-col bg-background">
        {/* Sidebar header */}
        <div className="p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-muted-foreground" />
            <span className="font-medium text-sm">Posts</span>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* New post button */}
        <div className="p-3 border-b border-border">
          <Button 
            onClick={handleNewPost} 
            className="w-full justify-start gap-2" 
            size="sm"
            variant={isCreating ? "secondary" : "outline"}
          >
            <Plus className="w-4 h-4" />
            New Post
          </Button>
        </div>

        {/* Posts list */}
        {isLoading ? (
          <div className="p-4 space-y-3">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : (
          <PostsList
            posts={posts || []}
            selectedId={selectedPost?.id || null}
            onSelect={handleSelectPost}
            onTogglePublish={(id, published) => togglePublish.mutate({ id, published })}
            onDelete={(id) => deletePost.mutate(id)}
          />
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {showEditor ? (
          <PostEditor
            formData={formData}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            onCancel={resetForm}
            authors={authors}
            isEditing={!!selectedPost}
            isSaving={createPost.isPending || updatePost.isPending || uploading}
            imageFile={imageFile}
            onImageChange={setImageFile}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <FileText className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-muted-foreground">Select a post or create a new one</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
