 import { useEditor, EditorContent } from "@tiptap/react";
 import StarterKit from "@tiptap/starter-kit";
 import Link from "@tiptap/extension-link";
 import Image from "@tiptap/extension-image";
 import Placeholder from "@tiptap/extension-placeholder";
 import { useEffect } from "react";
 import { RichTextToolbar } from "./RichTextToolbar";
 
 interface RichTextEditorProps {
   content: string;
   onChange: (content: string) => void;
 }
 
 export function RichTextEditor({ content, onChange }: RichTextEditorProps) {
   const editor = useEditor({
     extensions: [
       StarterKit.configure({
         heading: {
           levels: [2, 3],
         },
       }),
       Link.configure({
         openOnClick: false,
         HTMLAttributes: {
           class: "text-primary underline",
         },
       }),
       Image.configure({
         HTMLAttributes: {
           class: "rounded-lg max-w-full",
         },
       }),
       Placeholder.configure({
         placeholder: "Start writing your post...",
       }),
     ],
     content: content || "",
     onUpdate: ({ editor }) => {
       onChange(editor.getHTML());
     },
     editorProps: {
       attributes: {
         class:
           "prose prose-sm sm:prose-base max-w-none focus:outline-none min-h-[400px] px-4 py-3",
       },
     },
   });
 
   // Sync external content changes
   useEffect(() => {
     if (editor && content !== editor.getHTML()) {
       editor.commands.setContent(content || "");
     }
   }, [content, editor]);
 
   if (!editor) {
     return null;
   }
 
   return (
     <div className="rounded-lg border border-border overflow-hidden bg-background">
       <RichTextToolbar editor={editor} />
       <EditorContent editor={editor} />
     </div>
   );
 }