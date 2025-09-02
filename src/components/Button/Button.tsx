// components/Button.tsx
import { twMerge } from "tailwind-merge";
import React from "react";

export type Variant = "primary" | "outline" | "ghost";

type ButtonProps = {
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: Variant;
};

const Button: React.FC<ButtonProps> = ({
  type = "button",
  disabled = false,
  loading = false,
  children,
  onClick,
  className = "",
  variant = "primary",
}) => {
  const baseClasses = "w-full py-2 px-4 rounded-md transition cursor-pointer";

  const variantClasses: Record<Variant, string> = {
    primary: "bg-[#004175] text-white hover:bg-[#00325d]",
    outline:
      "bg-transparent text-[#004175] border border-[#004175] hover:bg-[#e6f0f8]",
    ghost: "bg-transparent text-[#004175] hover:bg-gray-100",
  };

  const disabledClasses = "opacity-50 cursor-not-allowed";

  const mergedClassName = twMerge(
    baseClasses,
    variantClasses[variant],
    (disabled || loading) && disabledClasses,
    className
  );

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={mergedClassName}
    >
      {loading ? "Loading..." : children}
    </button>
  );
};

export default Button;
