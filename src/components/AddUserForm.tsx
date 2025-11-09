// src/components/AddUserForm.tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useUserStore } from "../stores/userStore";
import Button from "./Button";

const schema = z.object({
  name: z.string().min(2, "Tên phải ít nhất 2 ký tự"),
  email: z.string().email("Email không hợp lệ"),
  phone: z.string().min(10, "Số điện thoại phải 10+ ký tự"),
});

type FormData = z.infer<typeof schema>;

export default function AddUserForm() {
  const { addUser, setSearchQuery } = useUserStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange", // Validate real-time
  });

  const onSubmit = async (data: FormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Mock API delay
      addUser(data);
      reset(); // Clear form
      setSearchQuery(""); // Clear search
      alert("User mới đã được thêm!");
    } catch (error) {
      alert("Lỗi thêm user!");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-md">
      <div>
        <input
          {...register("name")}
          placeholder="Tên đầy đủ"
          className={`w-full p-3 border rounded-xl ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className={`w-full p-3 border rounded-xl ${
            errors.email ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      <div>
        <input
          {...register("phone")}
          placeholder="Số điện thoại"
          className={`w-full p-3 border rounded-xl ${
            errors.phone ? "border-red-500" : "border-gray-300"
          }`}
        />
        {errors.phone && (
          <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        isLoading={isSubmitting}
        disabled={!isValid}
      >
        {isSubmitting ? "Đang thêm..." : "Thêm User Mới"}
      </Button>
    </form>
  );
}
