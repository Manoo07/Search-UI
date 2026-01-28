import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface User {
  id: number;
  name: string;
}

interface UserSelectorProps {
  currentUser: User;
  onUserChange: (user: User) => void;
  users: User[];
}

export function UserSelector({ currentUser, onUserChange, users }: UserSelectorProps) {
  const getInitials = (name: string) => {
    return name.split('#')[1] || name[0];
  };

  return (
    <Select
      value={String(currentUser.id)}
      onValueChange={(val) => {
        const user = users.find((u) => u.id === Number(val));
        if (user) onUserChange(user);
      }}
    >
      <SelectTrigger className="w-[180px] bg-secondary/50 border-border/50">
        <div className="flex items-center gap-2">
          <Avatar className="w-6 h-6">
            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.id}`} />
            <AvatarFallback>{getInitials(currentUser.name)}</AvatarFallback>
          </Avatar>
          <span className="truncate">{currentUser.name}</span>
        </div>
      </SelectTrigger>
      <SelectContent className="bg-card border-border">
        {users.map((user) => (
          <SelectItem key={user.id} value={String(user.id)}>
            <div className="flex items-center gap-2">
              <Avatar className="w-5 h-5">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`} />
                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
              </Avatar>
              <span>{user.name}</span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
