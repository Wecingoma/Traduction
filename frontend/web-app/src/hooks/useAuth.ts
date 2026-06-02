import { useEffect, useState } from 'react';
import { User } from '../types';
import { fetchUser } from '../services/authService';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      setUser(null);
      return;
    }

    fetchUser()
      .then((response) => setUser(response.data.data))
      .catch(() => {
        localStorage.removeItem('auth_token');
        setUser(null);
      });
  }, []);

  return { user, setUser };
}
