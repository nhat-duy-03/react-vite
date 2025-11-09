import { useFetchUsers } from "./hooks/useFetchUsers";
import { useState } from "react";
import { useLocalStorage } from "./hooks/useLocalStorage";

import Button from "./components/Button";
import UserCard from "./components/UserCard";

import SearchUser from "./components/SearchUser";

function App() {
  const { users, loading, error, refetch } = useFetchUsers();
  const [search, setSearch] = useLocalStorage("search_query", "");
  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );
  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading users...</div>
      </div>
    );
  if (error)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <div className="text-red-600 mb-4">Error: {error}</div>
        <Button onClick={refetch} variant="primary">
          Retry
        </Button>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          User List from API (Level 2!)
        </h1>
        <Button onClick={refetch} variant="secondary" className="mb-6">
          Refresh Users
        </Button>
        <SearchUser value={search} onChange={setSearch} />;
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
