"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

interface Props {
  label: string;
  type?: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  error?: string;
  defaultValue?: string | number; // ⬅️ Eita add kora hoise
}

export function FormInput({
  label,
  type = "text",
  name,
  required,
  placeholder,
  error,
  defaultValue,
}: Props) {
  const [show, setShow] = useState(false);
  const isPass = type === "password";
  const finalType = isPass ? (show ? "text" : "password") : type;

  return (
    <div className="space-y-1.5">
      <label className="text-sm font-semibold text-black/80">
        {label} {required && <span className="text-orange">*</span>}
      </label>
      <div className="relative">
        <input
          name={name}
          type={finalType}
          required={required}
          placeholder={placeholder}
          defaultValue={defaultValue}
          className={`w-full px-4 py-3.5 bg-white border rounded-xl text-sm focus:outline-none transition-all ${
            error
              ? "border-red-300 focus:border-red-400 focus:ring-[3px] focus:ring-red-100"
              : "border-peach/40 focus:border-orange focus:ring-[3px] focus:ring-orange/10"
          }`}
        />
        {isPass && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-black/30 hover:text-black/60 transition-colors"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500 font-medium">{error}</p>}
    </div>
  );
}
