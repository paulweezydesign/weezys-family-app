import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  CheckSquare,
  MessageSquare,
  FileText,
  Layout,
  Settings,
  ChevronLeft,
  ChevronRight,
  User,
  PlusCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

export function Sidebar() {
  const [expanded, setExpanded] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: "Dashboard", path: "/" },
    { icon: CheckSquare, label: "Chores", path: "/chores" },
    { icon: MessageSquare, label: "Chat", path: "/chat" },
    { icon: FileText, label: "Family Blog", path: "/blog" },
    { icon: Layout, label: "Widget Builder", path: "/widget-builder" },
    { icon: Settings, label: "Accessibility", path: "/settings/accessibility" },
  ];

  return (
    <div className={cn(
      "h-full border-r bg-background/60 backdrop-blur-sm transition-all duration-300",
      expanded ? "w-64" : "w-[70px]"
    )}>
      <div className="flex h-16 items-center border-b px-4">
        {expanded ? (
          <h2 className="text-xl font-bold">Family Hub</h2>
        ) : (
          <h2 className="text-xl font-bold">FH</h2>
        )}
        <Button 
          variant="ghost" 
          size="icon" 
          className="ml-auto" 
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
        </Button>
      </div>
      <div className="py-4">
        <div className="flex flex-col space-y-1 px-2">
          {navItems.map((item) => (
            <TooltipProvider key={item.path} delayDuration={0}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button
                    variant={location.pathname === item.path ? "secondary" : "ghost"}
                    className={cn(
                      "justify-start",
                      !expanded && "justify-center"
                    )}
                    onClick={() => navigate(item.path)}
                  >
                    <item.icon className="h-5 w-5 mr-2" />
                    {expanded && <span>{item.label}</span>}
                  </Button>
                </TooltipTrigger>
                {!expanded && (
                  <TooltipContent side="right">
                    {item.label}
                  </TooltipContent>
                )}
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
        <div className="mt-auto px-2 pt-4">
          <div className="space-y-2">
            {expanded ? (
              <div className="flex items-center border rounded-md p-2">
                <User className="h-5 w-5 mr-2" />
                <div className="flex flex-col">
                  <span className="text-sm font-medium">Roberto</span>
                  <span className="text-xs text-muted-foreground">Family Member</span>
                </div>
              </div>
            ) : (
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="right">
                    Roberto (Family Member)
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}