import { FlaskConical } from "lucide-react";
import { UserSelector } from "./UserSelector";
import { ViewToggle } from "./ViewToggle";

interface User {
  id: number;
  name: string;
}

interface HeaderProps {
  currentUser: User;
  onUserChange: (user: User) => void;
  currentView: 'search' | 'comparison';
  onViewChange: (view: 'search' | 'comparison') => void;
  users: User[];
}

export function Header({ currentUser, onUserChange, currentView, onViewChange, users }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <FlaskConical className="w-5 h-5 text-primary" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display text-xl font-bold tracking-tight">
              Context Based Search
            </h1>
            <span className="text-xs text-muted-foreground">
              PoC
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <ViewToggle value={currentView} onChange={onViewChange} />
          <div className="h-6 w-px bg-border" />
          <UserSelector currentUser={currentUser} onUserChange={onUserChange} users={users} />
        </div>
      </div>
    </header>
  );
}
