// src/pages/Users.tsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useFetchUsers } from "../hooks/useFetchUsers";
import { useUserStore } from "../stores/userStore";
import UserCard from "../components/UserCard";
import AddUserForm from "../components/AddUserForm";
import Button from "../components/Button";

export default function Users() {
  const { users: apiUsers, loading, error, refetch } = useFetchUsers();
  const {
    users: storeUsers,
    setSearchQuery,
    searchQuery,
    updateUsers,
    theme,
  } = useUserStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (apiUsers.length > 0) updateUsers(apiUsers); // Sync API → Store
  }, [apiUsers, updateUsers]);

  const filteredUsers = storeUsers.filter((u) =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // ... (giữ nguyên loading/error render)

  return (
    <div
      className={`p-8 ${
        theme === "dark" ? "bg-gray-900 text-white" : "bg-white"
      }`}
    >
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Users List (Level 4!)</h1>
        <Button onClick={() => navigate(-1)} variant="secondary">
          ← Back
        </Button>
      </div>
      <AddUserForm /> {/* Form mới! */}
      <input
        type="text"
        placeholder="Search..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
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
