// src/pages/Users.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetchUsers } from "../hooks/useFetchUsers";
import { useAppContext } from "../contexts/AppContext";
import UserCard from "../components/UserCard";
import Button from "../components/Button";

export default function Users() {
  const { users, loading, error, refetch } = useFetchUsers();
  const { setUserCount, globalSearch, setGlobalSearch } = useAppContext();
  const navigate = useNavigate();

  useEffect(() => {
    setUserCount(users.length); // Update global count
  }, [users, setUserCount]);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(globalSearch.toLowerCase())
  );

  if (loading) return <div className="p-8">Loading...</div>;
  if (error)
    return (
      <div className="p-8">
        <p className="text-red-600">{error}</p>
        <Button onClick={refetch}>Retry</Button>
      </div>
    );

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Users List</h1>
        <Button onClick={() => navigate(-1)} variant="secondary">
          ← Back Home
        </Button>
      </div>

      <input
        type="text"
        placeholder="Search users..."
        value={globalSearch}
        onChange={(e) => setGlobalSearch(e.target.value)}
        className="w-full max-w-md p-3 border rounded-xl mb-6"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
