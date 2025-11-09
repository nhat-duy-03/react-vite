import { useState, useEffect } from "react";

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}
interface UseFetchUsersReturn {
  users: User[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}
export function useFetchUsers(): UseFetchUsersReturn {
  const [users, setUser] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const data = await response.json();
      setUser(data);
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const refetch = () => fetchUsers();
  return { users, loading, error, refetch };
}
