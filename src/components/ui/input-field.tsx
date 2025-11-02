import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputFieldProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helper?: string;
}

const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  ({ className, label, error, helper, type, ...props }, ref) => {
    const [touched, setTouched] = React.useState(false);

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-semibold text-foreground mb-2">
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            "flex h-[52px] w-full rounded-input border border-input bg-surface px-4 text-base placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:border-accent disabled:cursor-not-allowed disabled:opacity-50 transition-all",
            error && touched && "border-danger focus-visible:ring-danger",
            className
          )}
          ref={ref}
          onBlur={() => setTouched(true)}
          {...props}
        />
        {((error && touched) || helper) && (
          <p
            className={cn(
              "mt-1.5 text-xs leading-4",
              error && touched ? "text-danger" : "text-muted"
            )}
          >
            {error && touched ? error : helper}
          </p>
        )}
      </div>
    );
  }
);
InputField.displayName = "InputField";

export { InputField };
