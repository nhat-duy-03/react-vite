import type { User } from "../hooks/useFetchUsers";

interface UserCardProps {
  user: User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-2">{user.name}</h3>
      <p className="text-gray-600 mb-1">Email: {user.email}</p>
      <p className="text-gray-600 mb-4">Phone: {user.phone}</p>
      <button className="text-indigo-600 hover:underline text-sm">
        View details
      </button>
    </div>
  );
}
