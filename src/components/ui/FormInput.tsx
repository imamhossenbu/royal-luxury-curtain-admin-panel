"use client";

interface Props {
  label: string;
  type?: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  defaultValue?: string;
}

export function FormInput({
  label,
  type = "text",
  name,
  required,
  placeholder,
  defaultValue,
}: Props) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-black/70">{label}</label>
      <input
        type={type}
        name={name}
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="w-full px-4 py-3 bg-white border border-peach/40 rounded-xl text-sm focus:outline-none focus:border-orange focus:ring-[3px] focus:ring-orange/10 transition-all placeholder:text-black/20"
      />
    </div>
  );
}
