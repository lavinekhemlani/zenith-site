 import { Editor } from "@tiptap/react";
 import {
   Bold,
   Italic,
   Heading2,
   Heading3,
   List,
   ListOrdered,
   Quote,
   Link,
   Image,
   Minus,
   Undo,
   Redo,
 } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import { Separator } from "@/components/ui/separator";
 import {
   Tooltip,
   TooltipContent,
   TooltipProvider,
   TooltipTrigger,
 } from "@/components/ui/tooltip";
 import { useState } from "react";
 import {
   Popover,
   PopoverContent,
   PopoverTrigger,
 } from "@/components/ui/popover";
 import { Input } from "@/components/ui/input";
 
 interface RichTextToolbarProps {
   editor: Editor;
 }
 
 export function RichTextToolbar({ editor }: RichTextToolbarProps) {
   const [linkUrl, setLinkUrl] = useState("");
   const [imageUrl, setImageUrl] = useState("");
   const [linkOpen, setLinkOpen] = useState(false);
   const [imageOpen, setImageOpen] = useState(false);
 
   const addLink = () => {
     if (linkUrl) {
       editor
         .chain()
         .focus()
         .extendMarkRange("link")
         .setLink({ href: linkUrl })
         .run();
       setLinkUrl("");
       setLinkOpen(false);
     }
   };
 
   const addImage = () => {
     if (imageUrl) {
       editor.chain().focus().setImage({ src: imageUrl }).run();
       setImageUrl("");
       setImageOpen(false);
     }
   };
 
   return (
     <TooltipProvider delayDuration={300}>
       <div className="flex items-center gap-0.5 p-1.5 bg-muted/50 border-b border-border flex-wrap">
         {/* Undo/Redo */}
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant="ghost"
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().undo().run()}
               disabled={!editor.can().undo()}
             >
               <Undo className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Undo <span className="text-muted-foreground ml-1">⌘Z</span>
           </TooltipContent>
         </Tooltip>
 
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant="ghost"
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().redo().run()}
               disabled={!editor.can().redo()}
             >
               <Redo className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Redo <span className="text-muted-foreground ml-1">⇧⌘Z</span>
           </TooltipContent>
         </Tooltip>
 
         <Separator orientation="vertical" className="h-5 mx-1" />
 
         {/* Text formatting */}
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={editor.isActive("bold") ? "secondary" : "ghost"}
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().toggleBold().run()}
             >
               <Bold className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Bold <span className="text-muted-foreground ml-1">⌘B</span>
           </TooltipContent>
         </Tooltip>
 
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={editor.isActive("italic") ? "secondary" : "ghost"}
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().toggleItalic().run()}
             >
               <Italic className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Italic <span className="text-muted-foreground ml-1">⌘I</span>
           </TooltipContent>
         </Tooltip>
 
         <Separator orientation="vertical" className="h-5 mx-1" />
 
         {/* Headings */}
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={
                 editor.isActive("heading", { level: 2 }) ? "secondary" : "ghost"
               }
               size="icon"
               className="h-8 w-8"
               onClick={() =>
                 editor.chain().focus().toggleHeading({ level: 2 }).run()
               }
             >
               <Heading2 className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Heading 2
           </TooltipContent>
         </Tooltip>
 
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={
                 editor.isActive("heading", { level: 3 }) ? "secondary" : "ghost"
               }
               size="icon"
               className="h-8 w-8"
               onClick={() =>
                 editor.chain().focus().toggleHeading({ level: 3 }).run()
               }
             >
               <Heading3 className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Heading 3
           </TooltipContent>
         </Tooltip>
 
         <Separator orientation="vertical" className="h-5 mx-1" />
 
         {/* Lists */}
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={editor.isActive("bulletList") ? "secondary" : "ghost"}
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().toggleBulletList().run()}
             >
               <List className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Bullet List
           </TooltipContent>
         </Tooltip>
 
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={editor.isActive("orderedList") ? "secondary" : "ghost"}
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().toggleOrderedList().run()}
             >
               <ListOrdered className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Numbered List
           </TooltipContent>
         </Tooltip>
 
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant={editor.isActive("blockquote") ? "secondary" : "ghost"}
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().toggleBlockquote().run()}
             >
               <Quote className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Quote
           </TooltipContent>
         </Tooltip>
 
         <Separator orientation="vertical" className="h-5 mx-1" />
 
         {/* Link */}
         <Popover open={linkOpen} onOpenChange={setLinkOpen}>
           <Tooltip>
             <TooltipTrigger asChild>
               <PopoverTrigger asChild>
                 <Button
                   type="button"
                   variant={editor.isActive("link") ? "secondary" : "ghost"}
                   size="icon"
                   className="h-8 w-8"
                 >
                   <Link className="w-4 h-4" />
                 </Button>
               </PopoverTrigger>
             </TooltipTrigger>
             <TooltipContent side="bottom" className="text-xs">
               Add Link
             </TooltipContent>
           </Tooltip>
           <PopoverContent className="w-80 p-3" align="start">
             <div className="flex gap-2">
               <Input
                 placeholder="https://..."
                 value={linkUrl}
                 onChange={(e) => setLinkUrl(e.target.value)}
                 onKeyDown={(e) => e.key === "Enter" && addLink()}
                 className="text-sm"
               />
               <Button size="sm" onClick={addLink}>
                 Add
               </Button>
             </div>
           </PopoverContent>
         </Popover>
 
         {/* Image */}
         <Popover open={imageOpen} onOpenChange={setImageOpen}>
           <Tooltip>
             <TooltipTrigger asChild>
               <PopoverTrigger asChild>
                 <Button
                   type="button"
                   variant="ghost"
                   size="icon"
                   className="h-8 w-8"
                 >
                   <Image className="w-4 h-4" />
                 </Button>
               </PopoverTrigger>
             </TooltipTrigger>
             <TooltipContent side="bottom" className="text-xs">
               Add Image
             </TooltipContent>
           </Tooltip>
           <PopoverContent className="w-80 p-3" align="start">
             <div className="flex gap-2">
               <Input
                 placeholder="Image URL..."
                 value={imageUrl}
                 onChange={(e) => setImageUrl(e.target.value)}
                 onKeyDown={(e) => e.key === "Enter" && addImage()}
                 className="text-sm"
               />
               <Button size="sm" onClick={addImage}>
                 Add
               </Button>
             </div>
           </PopoverContent>
         </Popover>
 
         {/* Divider */}
         <Tooltip>
           <TooltipTrigger asChild>
             <Button
               type="button"
               variant="ghost"
               size="icon"
               className="h-8 w-8"
               onClick={() => editor.chain().focus().setHorizontalRule().run()}
             >
               <Minus className="w-4 h-4" />
             </Button>
           </TooltipTrigger>
           <TooltipContent side="bottom" className="text-xs">
             Divider
           </TooltipContent>
         </Tooltip>
       </div>
     </TooltipProvider>
   );
 }