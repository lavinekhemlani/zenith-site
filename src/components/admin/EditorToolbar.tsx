import { Bold, Italic, Heading2, Heading3, List, ListOrdered, Quote, Link, Image, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface EditorToolbarProps {
  onInsert: (prefix: string, suffix: string) => void;
}

export function EditorToolbar({ onInsert }: EditorToolbarProps) {
  const tools = [
    { icon: Bold, label: "Bold", prefix: "**", suffix: "**", shortcut: "⌘B" },
    { icon: Italic, label: "Italic", prefix: "*", suffix: "*", shortcut: "⌘I" },
    { type: "separator" },
    { icon: Heading2, label: "Heading 2", prefix: "## ", suffix: "" },
    { icon: Heading3, label: "Heading 3", prefix: "### ", suffix: "" },
    { type: "separator" },
    { icon: List, label: "Bullet List", prefix: "- ", suffix: "" },
    { icon: ListOrdered, label: "Numbered List", prefix: "1. ", suffix: "" },
    { icon: Quote, label: "Quote", prefix: "> ", suffix: "" },
    { type: "separator" },
    { icon: Link, label: "Link", prefix: "[", suffix: "](url)" },
    { icon: Image, label: "Image", prefix: "![alt](", suffix: ")" },
    { icon: Minus, label: "Divider", prefix: "\n---\n", suffix: "" },
  ];

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex items-center gap-0.5 p-1.5 bg-muted/50 border-b border-border">
        {tools.map((tool, index) => {
          if (tool.type === "separator") {
            return <Separator key={index} orientation="vertical" className="h-5 mx-1" />;
          }
          
          const Icon = tool.icon!;
          return (
            <Tooltip key={tool.label}>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => onInsert(tool.prefix!, tool.suffix!)}
                >
                  <Icon className="w-4 h-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent side="bottom" className="text-xs">
                {tool.label}
                {tool.shortcut && <span className="ml-2 text-muted-foreground">{tool.shortcut}</span>}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
