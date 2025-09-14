import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Control, FieldPath, FieldValues } from "react-hook-form";

interface SelectOption {
  value: string;
  label: string;
}

interface FormSelectProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  placeholder?: string;
  options: SelectOption[];
  required?: boolean;
  className?: string;
  clearable?: boolean;
  clearLabel?: string;
}

export function FormSelect<T extends FieldValues>({
  control,
  name,
  label,
  placeholder = "Select...",
  options,
  required = false,
  className = "w-full",
  clearable = false,
  clearLabel = "Clear selection",
}: FormSelectProps<T>) {
  const NONE_VALUE = "__none__"; // Special value for placeholder

  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => {
        // Set internal value for the Select component
        const selectValue = field.value ?? NONE_VALUE;

        return (
          <FormItem>
            <FormLabel>
              {label}
              {required && " *"}
            </FormLabel>
            <FormControl className="relative">
              <Select
                value={selectValue}
                onValueChange={(value) => {
                  if (value === NONE_VALUE || value === "__clear__") {
                    field.onChange(undefined);
                  } else {
                    field.onChange(value);
                  }
                }}
              >
                <SelectTrigger className={className}>
                  <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {clearable && field.value && (
                    <SelectItem
                      value="__clear__"
                      className="text-muted-foreground"
                    >
                      {clearLabel}
                    </SelectItem>
                  )}
                  {options.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
}
