import * as React from "react";
import { Input } from "./input";
import { Button } from "./button";
import { Search, X } from "lucide-react";
import { cn } from "./utils";

interface SearchInputProps extends Omit<React.ComponentProps<typeof Input>, "onChange"> {
  onSearch?: (value: string) => void;
  onChange?: (value: string) => void;
  onClear?: () => void;
  debounce?: number;
}

export function SearchInput({
  className,
  onSearch,
  onChange,
  onClear,
  debounce = 300,
  ...props
}: SearchInputProps) {
  const [value, setValue] = React.useState("");
  const timeoutRef = React.useRef<NodeJS.Timeout>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange?.(newValue);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      onSearch?.(newValue);
    }, debounce);
  };

  const handleClear = () => {
    setValue("");
    onChange?.("");
    onSearch?.("");
    onClear?.();
  };

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        {...props}
        value={value}
        onChange={handleChange}
        className={cn("pl-9 pr-9", className)}
      />
      {value && (
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 p-0"
          onClick={handleClear}
        >
          <X className="h-4 w-4" />
        </Button>
      )}
    </div>
  );
}
