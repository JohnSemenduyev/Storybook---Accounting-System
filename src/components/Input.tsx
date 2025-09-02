// components/Input.tsx
import React from "react";
import { twMerge } from "tailwind-merge";

type InputProps = {
  label?: string;
  placeholder?: string;
  type?: string;
  name?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  className?: string;
  required?: boolean;
};

const Input: React.FC<InputProps> = ({
  label = "",
  placeholder = "",
  type = "text",
  name,
  value,
  onChange,
  disabled = false,
  className = "",
  required = false,
}) => {
  const inputClass = twMerge(
    "w-full px-3 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#004175] transition",
    disabled ? "bg-gray-100 cursor-not-allowed opacity-60" : "",
    className
  );

  return (
    <div className="space-y-1">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 relative top-[0]"
        >
          {label}
        </label>
      )}
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value ?? ""}
        onChange={onChange}
        disabled={disabled}
        required={required}
        className={inputClass}
     
      />
    </div>
  );
};

export default Input;
