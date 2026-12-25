import { useEffect, useId, useRef, useState } from "react";
import { IconChevron } from "./icons";

export type OptionGroup<T extends string> = {
  label: string;
  values: readonly T[];
  /** Stored value when the bulk row is chosen (multi-select only). */
  selectAllValue?: T;
  /** Label for the bulk row in the panel. */
  selectAllLabel?: string;
};

type Props<T extends string> = {
  label: string;
  groups: readonly OptionGroup<T>[];
  value: T[];
  onChange: (next: T[]) => void;
  single?: boolean;
  placeholder?: string;
  name?: string;
  formatOption?: (value: T) => string;
};

function groupForOption<T extends string>(groups: readonly OptionGroup<T>[], option: T) {
  return groups.find((group) => group.values.includes(option) || group.selectAllValue === option);
}

export function GroupedMultiSelect<T extends string>({
  label,
  groups,
  value,
  onChange,
  single = false,
  placeholder = "請選擇",
  name,
  formatOption = (v) => v,
}: Props<T>) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    function onDoc(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  function withoutGroupIndividuals(next: T[], group: OptionGroup<T>): T[] {
    return next.filter((v) => !group.values.includes(v));
  }

  function toggle(option: T) {
    if (single) {
      onChange([option]);
      setOpen(false);
      return;
    }
    let next = value;
    const group = groupForOption(groups, option);
    if (group?.selectAllValue && next.includes(group.selectAllValue)) {
      next = next.filter((v) => v !== group.selectAllValue);
    }
    if (next.includes(option)) {
      onChange(next.filter((v) => v !== option));
    } else {
      onChange([...next, option]);
    }
  }

  function toggleBulk(group: OptionGroup<T>) {
    if (single) return;
    const { selectAllValue, values: individuals } = group;
    if (selectAllValue) {
      if (value.includes(selectAllValue)) {
        onChange(value.filter((v) => v !== selectAllValue));
        return;
      }
      onChange([
        ...withoutGroupIndividuals(value, group),
        selectAllValue,
      ]);
      return;
    }
    const allSelected = individuals.every((option) => value.includes(option));
    if (allSelected) {
      onChange(value.filter((v) => !individuals.includes(v)));
      return;
    }
    const next = new Set(value);
    for (const option of individuals) next.add(option);
    onChange([...next]);
  }

  function bulkSelected(group: OptionGroup<T>): boolean {
    if (group.selectAllValue) return value.includes(group.selectAllValue);
    return group.values.every((option) => value.includes(option));
  }

  function optionSelected(group: OptionGroup<T>, option: T): boolean {
    if (group.selectAllValue && value.includes(group.selectAllValue)) return false;
    return value.includes(option);
  }

  const summary = value.length ? value.map(formatOption).join("、") : placeholder;

  return (
    <div className="gms" ref={rootRef}>
      <span className="gms-label">{label}</span>
      {name
        ? value.map((v) => (
          <input key={v} type="hidden" name={name} value={v} />
        ))
        : null}
      <button
        type="button"
        className="gms-control"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={value.length ? "gms-value" : "gms-placeholder"}>{summary}</span>
        <IconChevron className="gms-chevron" />
      </button>
      {open ? (
        <div className="gms-panel" id={listId} role="listbox" aria-multiselectable={!single}>
          {groups.map((group) => (
            <div key={group.label} className="gms-group">
              <p className="gms-group-label">{group.label}</p>
              <ul className="gms-options">
                {group.selectAllLabel && !single ? (
                  <li>
                    <button
                      type="button"
                      className={`gms-option gms-option-bulk${bulkSelected(group) ? " is-selected" : ""}`}
                      onClick={() => toggleBulk(group)}
                    >
                      <span className="gms-check" aria-hidden="true">
                        {bulkSelected(group) ? "✓" : ""}
                      </span>
                      {group.selectAllLabel}
                    </button>
                  </li>
                ) : null}
                {group.values.map((option) => {
                  const selected = optionSelected(group, option);
                  return (
                    <li key={option}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={selected}
                        className={`gms-option${selected ? " is-selected" : ""}`}
                        onClick={() => toggle(option)}
                      >
                        <span className="gms-check" aria-hidden="true">{selected ? "✓" : ""}</span>
                        {formatOption(option)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}