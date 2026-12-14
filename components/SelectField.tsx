import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options: {
    label: string;
    value: string;
  }[];
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  (
    { label, error, helperText, options, className, id, name, ...props },
    ref,
  ) => {
    const selectId =
      id ||
      name ||
      (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="flex w-full flex-col gap-1.5">
        {label && (
          <label
            htmlFor={selectId}
            className="text-text-primary text-sm font-medium"
          >
            {label}
          </label>
        )}

        <select
          id={selectId}
          name={name}
          ref={ref}
          className={cn(
            "bg-card border-border text-text-primary focus:border-brand focus:ring-brand-subtle w-full rounded-lg border px-3.5 py-2.5 text-sm transition focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60",
            error &&
              "border-danger focus:border-danger focus:ring-danger-background",
            className,
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {error ? (
          <span className="text-danger text-xs">{error}</span>
        ) : helperText ? (
          <span className="text-text-secondary text-xs">{helperText}</span>
        ) : null}
      </div>
    );
  },
);

SelectField.displayName = "SelectField";

export default SelectField;
