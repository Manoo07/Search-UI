import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { SearchView } from "@/components/SearchView";
import { ComparisonView } from "@/components/ComparisonView";
import { api } from "@/services/api";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, Loader2 } from "lucide-react";

interface User {
  id: number;
  name: string;
}

// Sample users to choose from (MovieLens has 943 users)
const SAMPLE_USER_IDS = [1, 42, 87, 100, 156, 200, 300, 400, 500, 600];

const Index = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User>({ id: 42, name: "User #42" });
  const [currentView, setCurrentView] = useState<'search' | 'comparison'>('search');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        // Fetch sample users to populate the selector
        const userPromises = SAMPLE_USER_IDS.map(async (id) => {
          try {
            const userContext = await api.users.getContext(id);
            return { id: userContext.user_id, name: userContext.username };
          } catch {
            return { id, name: `User #${id}` };
          }
        });
        
        const loadedUsers = await Promise.all(userPromises);
        setUsers(loadedUsers);
        
        // Set the first user as current if available
        if (loadedUsers.length > 0) {
          const defaultUser = loadedUsers.find(u => u.id === 42) || loadedUsers[0];
          setCurrentUser(defaultUser);
        }
      } catch (err: any) {
        setError('Failed to load users. Please check if the API is running.');
        // Fallback to sample users
        setUsers(SAMPLE_USER_IDS.map(id => ({ id, name: `User #${id}` })));
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header
        currentUser={currentUser}
        onUserChange={setCurrentUser}
        currentView={currentView}
        onViewChange={setCurrentView}
        users={users}
      />
      
      <main>
        {error && (
          <div className="container py-4">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          </div>
        )}
        
        {currentView === 'search' ? (
          <SearchView user={currentUser} />
        ) : (
          <ComparisonView user={currentUser} />
        )}
      </main>
    </div>
  );
};

export default Index;
