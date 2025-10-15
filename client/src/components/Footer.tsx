import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="fixed bottom-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-t">
      <div className="container flex h-14 items-center justify-between">
        <p className="mx-6 text-sm text-muted-foreground">
          Family Hub - Connecting families through technology
        </p>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          Made with <Heart className="h-3 w-3 fill-current text-red-500" /> for families
        </div>
      </div>
    </footer>
  )
}