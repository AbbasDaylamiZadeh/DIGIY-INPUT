import { type ChangeEvent, useState } from "react";

import { cn } from "@/lib/utils";
import { formatNumber } from "@/registry/new-york/digit-input/number-format";

import { Field, FieldGroup } from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group";

interface DigitInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "className"> {
  field?: {
    value?: number | null;
    onChange: (value: number | null) => void;
  };
  value?: number | null;
  onChange?: (value: number | null) => void;
  inputClassName?: string;
  placeholder?: string;
  className?: string;
  suffix?: string;
  prefix?: string;
  locale?: string;
  disabled?: boolean;
}

const DigitInput = ({
  className,
  field,
  value: controlledValue,
  onChange: controlledOnChange,
  inputClassName,
  placeholder = "Enter number",
  suffix,
  prefix,
  locale = "en-US",
  disabled = false,
  ...props
}: DigitInputProps) => {
  const [localDisplayValue, setLocalDisplayValue] = useState<string | null>(null);

  const value = field?.value ?? controlledValue;
  const onChange = field?.onChange ?? controlledOnChange;

  const { display: displayValueFromProp } = formatNumber(value ?? null, locale);
  const displayValue = localDisplayValue ?? displayValueFromProp;

  const handleChange = (raw: string) => {
    const { display, numeric, isValidNumber } = formatNumber(raw, locale);
    setLocalDisplayValue(display);
    if (onChange) {
      onChange(isValidNumber ? numeric : null);
    }
  };

  const handleBlur = () => {
    setLocalDisplayValue(null);
  };

  return (
    <FieldGroup className={className} {...props}>
      <Field>
        <InputGroup data-disabled={disabled}>
          {prefix && (
            <InputGroupAddon align="inline-start">
              <InputGroupText>{prefix}</InputGroupText>
            </InputGroupAddon>
          )}
          <InputGroupInput
            placeholder={placeholder}
            inputMode="numeric"
            className={cn(inputClassName)}
            value={displayValue}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleChange(e.target.value)
            }
            onBlur={handleBlur}
            disabled={disabled}
          />
          {suffix && (
            <InputGroupAddon align="inline-end">
              <InputGroupText
                className={cn(
                  value != null &&
                    value > 0 &&
                    "text-green-600 dark:text-green-400",
                  value === 0 && "text-muted-foreground"
                )}
              >
                {suffix}
              </InputGroupText>
            </InputGroupAddon>
          )}
        </InputGroup>
      </Field>
    </FieldGroup>
  );
};

export default DigitInput;