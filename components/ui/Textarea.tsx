import { cn } from "@/lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  required?: boolean;
}

export default function Textarea({
  label,
  error,
  required,
  className,
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || props.name;

  return (
    <div>
      {label && (
        <label htmlFor={textareaId} className="block text-[13px] font-semibold text-[#334155] mb-1.5">
          {label}
          {required && <span className="text-[#ef4444] ml-0.5">*</span>}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(
          "w-full px-4 py-3 rounded-xl border border-[#e2e8f0] text-[14px] text-[#0f172a]",
          "placeholder:text-[#cbd5e1] focus:outline-none focus:ring-2 focus:ring-[#0369a1]/30 focus:border-[#0369a1]",
          "transition-all duration-150 resize-none",
          error && "border-[#ef4444] focus:ring-[#ef4444]/30",
          className
        )}
        {...props}
      />
      {error && <p className="text-[12px] text-[#ef4444] mt-1">{error}</p>}
    </div>
  );
}
