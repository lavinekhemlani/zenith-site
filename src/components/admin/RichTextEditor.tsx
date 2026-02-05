 import { useEditor, EditorContent } from "@tiptap/react";
 import StarterKit from "@tiptap/starter-kit";
 import Link from "@tiptap/extension-link";
 import Image from "@tiptap/extension-image";
 import Placeholder from "@tiptap/extension-placeholder";
 import { TextStyle } from "@tiptap/extension-text-style";
 import { Extension } from "@tiptap/core";
 import { useEffect } from "react";
 import { RichTextToolbar } from "./RichTextToolbar";
 
 // Custom font size extension
 const FontSize = Extension.create({
   name: "fontSize",
   addOptions() {
     return {
       types: ["textStyle"],
     };
   },
   addGlobalAttributes() {
     return [
       {
         types: this.options.types,
         attributes: {
           fontSize: {
             default: null,
             parseHTML: (element) => element.style.fontSize?.replace(/['"]+/g, ""),
             renderHTML: (attributes) => {
               if (!attributes.fontSize) {
                 return {};
               }
               return {
                 style: `font-size: ${attributes.fontSize}`,
               };
             },
           },
         },
       },
     ];
   },
   addCommands() {
     return {
       setFontSize:
         (fontSize: string) =>
         ({ chain }) => {
           return chain().setMark("textStyle", { fontSize }).run();
         },
       unsetFontSize:
         () =>
         ({ chain }) => {
           return chain().setMark("textStyle", { fontSize: null }).removeEmptyTextStyle().run();
         },
     };
   },
 });
 
 // Helper to strip fonts but preserve structure from pasted HTML
 function cleanPastedHTML(html: string): string {
   const parser = new DOMParser();
   const doc = parser.parseFromString(html, "text/html");
 
   // Remove all font-family styles but keep other styles
   const allElements = doc.body.querySelectorAll("*");
   allElements.forEach((el) => {
     const element = el as HTMLElement;
     // Remove font-family from inline styles
     if (element.style.fontFamily) {
       element.style.fontFamily = "";
     }
     // Remove font tags
     if (element.tagName === "FONT") {
       const span = document.createElement("span");
       span.innerHTML = element.innerHTML;
       element.replaceWith(span);
     }
     // Remove class attributes that might contain font classes
     element.removeAttribute("class");
   });
 
   return doc.body.innerHTML;
 }
 
 interface RichTextEditorProps {
   content: string;
   onChange: (content: string) => void;
 }
 
 export function RichTextEditor({ content, onChange }: RichTextEditorProps) {
   const editor = useEditor({
     extensions: [
       StarterKit.configure({
         heading: false, // Disable headings
       }),
       TextStyle,
       FontSize,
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
       // Clean pasted HTML to strip fonts but preserve spacing
       transformPastedHTML(html) {
         return cleanPastedHTML(html);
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