import { useUserStore } from "../stores/userStore";
import type { User } from "../hooks/useFetchUsers";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  const deleteUser = useUserStore((state) => state.deleteUser);

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <h3 className="text-xl font-bold mb-2">{user.name}</h3>
      <p className="text-gray-600">Email: {user.email}</p>
      <p className="text-gray-600 mb-4">Phone: {user.phone}</p>

      <button
        onClick={() => deleteUser(user.id)}
        className="text-red-600 hover:underline text-sm"
      >
        Delete user
      </button>
    </div>
  );
}
