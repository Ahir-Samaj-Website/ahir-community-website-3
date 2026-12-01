import {
  Children,
  isValidElement,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type OptionHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from "react";
import { ChevronDown } from "lucide-react";

type StyledOption = {
  value: string;
  label: string;
  disabled: boolean;
};

type StyledSelectProps = {
  children: ReactNode;
  value?: string;
  defaultValue?: string;
  name?: string;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  onValueChange?: (value: string) => void;
};

function optionText(content: ReactNode): string {
  return Children.toArray(content)
    .map((part) => {
      if (typeof part === "string" || typeof part === "number")
        return String(part);
      if (isValidElement<{ children?: ReactNode }>(part))
        return optionText(part.props.children);
      return "";
    })
    .join("");
}

export function StyledSelect({
  children,
  value,
  defaultValue,
  name,
  className = "",
  ariaLabel,
  disabled = false,
  onValueChange,
}: StyledSelectProps) {
  const options = useMemo<StyledOption[]>(
    () =>
      Children.toArray(children).flatMap((child) => {
        if (!isValidElement(child) || child.type !== "option") return [];
        const option = child as ReactElement<
          OptionHTMLAttributes<HTMLOptionElement>
        >;
        const label = optionText(option.props.children);
        return [
          {
            value: String(option.props.value ?? label),
            label,
            disabled: Boolean(option.props.disabled),
          },
        ];
      }),
    [children],
  );
  const initialValue =
    defaultValue ?? options.find((option) => !option.disabled)?.value ?? "";
  const [internalValue, setInternalValue] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const currentValue = value ?? internalValue;
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === currentValue),
  );
  const selected = options[selectedIndex];

  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  useEffect(() => {
    const form = rootRef.current?.closest("form");
    if (!form || value !== undefined) return;
    const reset = () =>
      window.requestAnimationFrame(() => setInternalValue(initialValue));
    form.addEventListener("reset", reset);
    return () => form.removeEventListener("reset", reset);
  }, [initialValue, value]);

  const choose = (nextValue: string) => {
    if (value === undefined) setInternalValue(nextValue);
    onValueChange?.(nextValue);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const move = (step: number) => {
    if (!options.length) return;
    let next = activeIndex;
    do next = (next + step + options.length) % options.length;
    while (options[next]?.disabled && next !== activeIndex);
    setActiveIndex(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "Escape") {
      setOpen(false);
      return;
    }
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) {
        setActiveIndex(selectedIndex);
        setOpen(true);
      } else move(event.key === "ArrowDown" ? 1 : -1);
      return;
    }
    if ((event.key === "Enter" || event.key === " ") && open) {
      event.preventDefault();
      const option = options[activeIndex];
      if (option && !option.disabled) choose(option.value);
    }
  };

  return (
    <div
      ref={rootRef}
      className={`styled-select ${open ? "is-open" : ""} ${className}`.trim()}
    >
      {name && <input type="hidden" name={name} value={currentValue} />}
      <button
        ref={buttonRef}
        type="button"
        className="styled-select-trigger"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        disabled={disabled}
        onClick={() => {
          setActiveIndex(selectedIndex);
          setOpen((current) => !current);
        }}
        onKeyDown={onKeyDown}
      >
        <span>{selected?.label ?? ""}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      {open && (
        <div
          id={listId}
          className="styled-select-menu"
          role="listbox"
          aria-label={ariaLabel}
        >
          {options.map((option, index) => (
            <button
              type="button"
              key={`${option.value}-${index}`}
              role="option"
              aria-selected={option.value === currentValue}
              disabled={option.disabled}
              className={`${option.value === currentValue ? "is-selected" : ""} ${index === activeIndex ? "is-active" : ""}`.trim()}
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => choose(option.value)}
            >
              <span>{option.label}</span>
              {option.value === currentValue && <i aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
