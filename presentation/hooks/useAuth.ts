import { useEffect, useState } from 'react';
import { getCurrentUserAction } from '../../data/server-actions/auth-actions';

export function useAuth() {
  const [user, setUser] = useState<{ id: string; email: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      const result = await getCurrentUserAction();
      if (result.success && result.user) {
        setUser(result.user);
      }
      setIsLoading(false);
    }
    checkAuth();
  }, []);

  return { user, isLoading };
}

