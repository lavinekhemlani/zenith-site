import { useState, useEffect } from "react";
import { Layout } from "@/components/Layout";
import { motion } from "framer-motion";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { Plus, Pencil, Trash2, Eye, EyeOff, Lock, LogOut } from "lucide-react";
import { format } from "date-fns";

// Team members for author selection
const authors = [
  { name: "Lavine Hemlani", role: "Chief Executive Officer" },
  { name: "Robert Edwards", role: "Managing Director" },
  { name: "Anirudh Kumar", role: "Chief Technology Officer" },
  { name: "Shreyas Manchanda", role: "Chief Growth Officer" },
  { name: "Alan Chau", role: "Business Development Lead (East Coast)" },
  { name: "Matt Visser", role: "Business Development Lead (West Coast)" },
  { name: "Mayank Mihir", role: "Head of Operations" },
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

const ADMIN_PASSWORD = "zenith2024";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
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

  // Check session storage for auth
  useEffect(() => {
    const authStatus = sessionStorage.getItem("zenith_admin_auth");
    if (authStatus === "true") {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem("zenith_admin_auth", "true");
      setAuthError("");
    } else {
      setAuthError("Invalid password");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("zenith_admin_auth");
  };

  const { data: posts, isLoading } = useQuery({
    queryKey: ["admin-blog-posts"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .order("created_at", { ascending: false });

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
      toast({ title: "Post created successfully" });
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
      toast({ title: "Post updated successfully" });
    },
    onError: (error) => {
      toast({ title: "Error updating post", description: error.message, variant: "destructive" });
    },
  });

  const deletePost = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("blog_posts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-blog-posts"] });
      toast({ title: "Post deleted successfully" });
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
    setIsEditing(null);
    setShowForm(false);
  };

  const handleEdit = (post: BlogPost) => {
    setFormData({
      title: post.title,
      description: post.description,
      content: post.content,
      featured_image: post.featured_image || "",
      author_name: post.author_name,
      author_role: post.author_role || "",
      published: post.published,
    });
    setIsEditing(post.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEditing) {
      updatePost.mutate({ id: isEditing, data: formData });
    } else {
      createPost.mutate(formData);
    }
  };

  const handleAuthorChange = (authorName: string) => {
    const selectedAuthor = authors.find((a) => a.name === authorName);
    setFormData({
      ...formData,
      author_name: authorName,
      author_role: selectedAuthor?.role || "",
    });
  };

  const insertMarkdown = (prefix: string, suffix: string) => {
    const textarea = document.getElementById("content") as HTMLTextAreaElement;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = formData.content.substring(start, end);
    const newText = formData.content.substring(0, start) + prefix + selectedText + suffix + formData.content.substring(end);
    
    setFormData({ ...formData, content: newText });
    
    // Restore cursor position after the inserted text
    setTimeout(() => {
      textarea.focus();
      const newCursorPos = start + prefix.length + selectedText.length + suffix.length;
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <section className="section-padding min-h-[60vh] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md"
          >
            <Card>
              <CardHeader className="text-center">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Lock className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="heading-md">Admin Access</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                    />
                    {authError && <p className="text-destructive text-sm mt-1">{authError}</p>}
                  </div>
                  <Button type="submit" className="w-full">
                    Access Admin
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="section-padding">
        <div className="container-wide">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="heading-lg">Blog Admin</h1>
              <p className="body-md text-muted-foreground mt-2">Manage your blog posts</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
              {!showForm && (
                <Button onClick={() => setShowForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  New Post
                </Button>
              )}
            </div>
          </div>

          {/* Form */}
          {showForm && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>{isEditing ? "Edit Post" : "Create New Post"}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="title">Title</Label>
                        <Input
                          id="title"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          placeholder="Enter post title"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="author">Author</Label>
                        <Select value={formData.author_name} onValueChange={handleAuthorChange}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select author" />
                          </SelectTrigger>
                          <SelectContent>
                            {authors.map((author) => (
                              <SelectItem key={author.name} value={author.name}>
                                {author.name} - {author.role}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        placeholder="Brief description for the post preview"
                        rows={2}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="content">Content</Label>
                      <div className="flex gap-1 p-1 bg-muted rounded-t-md border border-b-0">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs font-bold"
                          onClick={() => insertMarkdown("**", "**")}
                        >
                          B
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs italic"
                          onClick={() => insertMarkdown("*", "*")}
                        >
                          I
                        </Button>
                        <div className="w-px bg-border mx-1" />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => insertMarkdown("## ", "")}
                        >
                          H2
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => insertMarkdown("### ", "")}
                        >
                          H3
                        </Button>
                        <div className="w-px bg-border mx-1" />
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => insertMarkdown("- ", "")}
                        >
                          • List
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => insertMarkdown("1. ", "")}
                        >
                          1. List
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 px-2 text-xs"
                          onClick={() => insertMarkdown("> ", "")}
                        >
                          Quote
                        </Button>
                      </div>
                      <Textarea
                        id="content"
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        placeholder="Write your blog post content here..."
                        rows={12}
                        required
                        className="font-mono text-sm rounded-t-none"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="image">Featured Image</Label>
                      <div className="flex gap-4">
                        <Input
                          id="image"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                          className="flex-1"
                        />
                        <Input
                          placeholder="Or paste image URL"
                          value={formData.featured_image}
                          onChange={(e) => setFormData({ ...formData, featured_image: e.target.value })}
                          className="flex-1"
                        />
                      </div>
                      {(formData.featured_image || imageFile) && (
                        <div className="mt-2 aspect-video max-w-xs rounded-lg overflow-hidden bg-muted">
                          <img
                            src={imageFile ? URL.createObjectURL(imageFile) : formData.featured_image}
                            alt="Preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <Switch
                        id="published"
                        checked={formData.published}
                        onCheckedChange={(checked) => setFormData({ ...formData, published: checked })}
                      />
                      <Label htmlFor="published">Publish immediately</Label>
                    </div>

                    <div className="flex gap-4">
                      <Button type="submit" disabled={createPost.isPending || updatePost.isPending || uploading}>
                        {uploading ? "Uploading..." : isEditing ? "Update Post" : "Create Post"}
                      </Button>
                      <Button type="button" variant="outline" onClick={resetForm}>
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Posts List */}
          {isLoading ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-24 w-full" />
              ))}
            </div>
          ) : posts && posts.length > 0 ? (
            <div className="space-y-4">
              {posts.map((post) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border border-border rounded-lg p-6 flex items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-6 flex-1 min-w-0">
                    {post.featured_image && (
                      <img
                        src={post.featured_image}
                        alt={post.title}
                        className="w-20 h-14 rounded-md object-cover flex-shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-medium truncate">{post.title}</h3>
                      <p className="text-sm text-muted-foreground truncate">{post.description}</p>
                      <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                        <span>{post.author_name}</span>
                        <span>{format(new Date(post.created_at), "MMM d, yyyy")}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => togglePublish.mutate({ id: post.id, published: !post.published })}
                      title={post.published ? "Unpublish" : "Publish"}
                    >
                      {post.published ? (
                        <Eye className="w-4 h-4 text-green-600" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-muted-foreground" />
                      )}
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleEdit(post)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        if (confirm("Are you sure you want to delete this post?")) {
                          deletePost.mutate(post.id);
                        }
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 border border-dashed border-border rounded-lg">
              <p className="text-muted-foreground">No blog posts yet. Create your first post!</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}