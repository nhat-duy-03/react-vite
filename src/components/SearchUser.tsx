interface SearchUserProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchUser({ value, onChange }: SearchUserProps) {
  return (
    <input
      type="text"
      placeholder="Tìm user..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-3 border rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
    />
  );
}
