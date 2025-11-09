// src/stores/userStore.ts
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { type User } from "../hooks/useFetchUsers"; // Reuse type

interface UserStore {
  users: User[];
  searchQuery: string;
  theme: "light" | "dark";
  addUser: (newUser: Omit<User, "id">) => void;
  deleteUser: (id: number) => void; // ✅ thêm
  setSearchQuery: (query: string) => void;
  toggleTheme: () => void;
  updateUsers: (users: User[]) => void;
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      users: [],
      searchQuery: "",
      theme: "light",
      addUser: (newUser) => {
        const id = Date.now(); // Mock ID
        set({ users: [...get().users, { ...newUser, id }] });
      },
      deleteUser: (id) =>
        set((state) => ({
          users: state.users.filter((u) => u.id !== id),
        })),
      setSearchQuery: (query) => set({ searchQuery: query }),
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === "light" ? "dark" : "light" })),
      updateUsers: (users) => set({ users }),
    }),
    {
      name: "user-storage", // Key cho localStorage
      storage: createJSONStorage(() => localStorage),
    }
  )
);
