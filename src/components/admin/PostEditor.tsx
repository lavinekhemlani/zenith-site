import { useRef, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { EditorToolbar } from "./EditorToolbar";
import { ImagePlus, X, Loader2 } from "lucide-react";

interface Author {
  name: string;
  role: string;
}

interface FormData {
  title: string;
  description: string;
  content: string;
  featured_image: string;
  author_name: string;
  author_role: string;
  published: boolean;
}

interface PostEditorProps {
  formData: FormData;
  onChange: (data: Partial<FormData>) => void;
  onSubmit: () => void;
  onCancel: () => void;
  authors: Author[];
  isEditing: boolean;
  isSaving: boolean;
  imageFile: File | null;
  onImageChange: (file: File | null) => void;
}

export function PostEditor({
  formData,
  onChange,
  onSubmit,
  onCancel,
  authors,
  isEditing,
  isSaving,
  imageFile,
  onImageChange,
}: PostEditorProps) {
  const contentRef = useRef<HTMLTextAreaElement>(null);

  const handleAuthorChange = (name: string) => {
    const author = authors.find((a) => a.name === name);
    onChange({
      author_name: name,
      author_role: author?.role || "",
    });
  };

  const insertMarkdown = (prefix: string, suffix: string) => {
    const textarea = contentRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selected = formData.content.substring(start, end);
    const newContent =
      formData.content.substring(0, start) +
      prefix +
      selected +
      suffix +
      formData.content.substring(end);

    onChange({ content: newContent });

    setTimeout(() => {
      textarea.focus();
      const newPos = start + prefix.length + selected.length + suffix.length;
      textarea.setSelectionRange(newPos, newPos);
    }, 0);
  };

  const imagePreview = imageFile ? URL.createObjectURL(imageFile) : formData.featured_image;

  return (
    <div className="flex flex-col h-full">
      {/* Top bar with publish controls */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={onCancel}>
            ← Back
          </Button>
          <div className="flex items-center gap-2">
            <Switch
              id="published"
              checked={formData.published}
              onCheckedChange={(checked) => onChange({ published: checked })}
            />
            <Label htmlFor="published" className="text-sm cursor-pointer">
              {formData.published ? "Published" : "Draft"}
            </Label>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Select value={formData.author_name} onValueChange={handleAuthorChange}>
            <SelectTrigger className="w-48 h-9 text-sm">
              <SelectValue placeholder="Author" />
            </SelectTrigger>
            <SelectContent>
              {authors.map((author) => (
                <SelectItem key={author.name} value={author.name}>
                  {author.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          <Button onClick={onSubmit} disabled={isSaving} size="sm">
            {isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {isEditing ? "Save" : "Create"}
          </Button>
        </div>
      </div>

      {/* Editor content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-8">
          {/* Title */}
          <input
            type="text"
            value={formData.title}
            onChange={(e) => onChange({ title: e.target.value })}
            placeholder="Post title"
            className="w-full text-3xl md:text-4xl font-serif font-normal bg-transparent border-none outline-none placeholder:text-muted-foreground/50 mb-4"
          />

          {/* Description */}
          <textarea
            value={formData.description}
            onChange={(e) => onChange({ description: e.target.value })}
            placeholder="Write a brief description..."
            className="w-full text-lg text-muted-foreground bg-transparent border-none outline-none resize-none placeholder:text-muted-foreground/40 mb-8 leading-relaxed"
            rows={2}
          />

          {/* Featured Image */}
          <div className="mb-8">
            {imagePreview ? (
              <div className="relative aspect-[16/9] rounded-lg overflow-hidden bg-muted group">
                <img
                  src={imagePreview}
                  alt="Featured"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => {
                    onImageChange(null);
                    onChange({ featured_image: "" });
                  }}
                  className="absolute top-3 right-3 p-1.5 bg-background/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center aspect-[16/9] rounded-lg border-2 border-dashed border-border hover:border-muted-foreground/50 transition-colors cursor-pointer bg-muted/30">
                <ImagePlus className="w-8 h-8 text-muted-foreground mb-2" />
                <span className="text-sm text-muted-foreground">Add featured image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => onImageChange(e.target.files?.[0] || null)}
                  className="hidden"
                />
              </label>
            )}
            {!imagePreview && (
              <Input
                placeholder="Or paste image URL..."
                value={formData.featured_image}
                onChange={(e) => onChange({ featured_image: e.target.value })}
                className="mt-3 text-sm"
              />
            )}
          </div>

          {/* Content Editor */}
          <div className="rounded-lg border border-border overflow-hidden">
            <EditorToolbar onInsert={insertMarkdown} />
            <Textarea
              ref={contentRef}
              value={formData.content}
              onChange={(e) => onChange({ content: e.target.value })}
              placeholder="Write your post content here...

Use Markdown for formatting:
• **bold** and *italic* text
• ## Headings and ### Subheadings  
• - Bullet points
• > Blockquotes
• [links](url)"
              className="min-h-[400px] border-none rounded-none font-mono text-sm resize-none focus-visible:ring-0"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
