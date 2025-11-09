import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  description?: string;
  icon?: string;
  children?: ReactNode;
}

export default function Card({
  children,
  title = "",
  description = "",
  icon = "",
  ...props
}: CardProps) {
  return (
    <div
      className="text-center max-w-sm mx-auto bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 p-6"
      {...props}
    >
      {icon && <div className="text-4xl mb-4">{icon}</div>}
      {title && (
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
      )}
      {description && <p className="text-gray-600 mb-4">{description}</p>}
      {children}
    </div>
  );
}
