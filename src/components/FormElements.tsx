import React, { useState, KeyboardEvent, useId } from 'react';
import { Check, X, ChevronDown } from 'lucide-react';

interface SelectProps {
  options: { value: string; label: string; description?: string }[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
  id?: string;
}

export function Select({ options, value, onChange, name, id }: SelectProps) {
  const generatedId = useId();
  const selectId = id || generatedId;

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div className="relative">
      <select
        id={selectId}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-sm border border-[var(--panel-border)] bg-[var(--panel-bg)] p-4 pr-10 text-sm font-semibold text-white transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)] cursor-pointer"
      >
        <option value="" disabled>Select an option</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 top-0 bottom-0 h-[54px] flex items-center px-4 text-[var(--text-muted)] group-focus-within:text-[var(--accent)]">
        <ChevronDown size={16} aria-hidden="true" />
      </div>
      {selectedOption?.description && (
        <div className="mt-2 text-xs font-mono tracking-wide text-[var(--accent)]">
          {selectedOption.description}
        </div>
      )}
    </div>
  );
}

interface RadioGroupProps {
  options: { value: string; label: string; description?: string }[];
  value: string;
  onChange: (value: string) => void;
  name?: string;
}

export function RadioGroup({ options, value, onChange, name }: RadioGroupProps) {
  const generatedName = useId();
  const groupName = name || generatedName;

  return (
    <fieldset className="space-y-3">
      {options.map((opt) => (
        <label
          key={opt.value}
          className={`relative flex cursor-pointer rounded-sm border p-5 transition-colors focus-within:ring-2 focus-within:ring-[var(--accent)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--bg-dark)] ${
            value === opt.value
              ? 'border-[var(--accent)] bg-[var(--panel-bg)]'
              : 'border-[var(--panel-border)] bg-transparent hover:bg-[var(--panel-bg)]'
          }`}
        >
          <div className="flex w-full items-center justify-between">
            <div className="flex flex-col">
              <span className={`block text-sm font-semibold ${value === opt.value ? 'text-white' : 'text-[var(--text-main)]'}`}>
                {opt.label}
              </span>
              {opt.description && (
                <span className={`mt-2 flex items-center text-xs font-mono tracking-wide ${value === opt.value ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'}`}>
                  {opt.description}
                </span>
              )}
            </div>
            <div aria-hidden="true" className={`flex h-4 w-4 items-center justify-center border-2 ${value === opt.value ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[var(--text-muted)]'}`}>
              {value === opt.value && <div className="h-1.5 w-1.5 bg-black" />}
            </div>
          </div>
          <input
            type="radio"
            name={groupName}
            className="sr-only"
            value={opt.value}
            checked={value === opt.value}
            onChange={() => onChange(opt.value)}
          />
        </label>
      ))}
    </fieldset>
  );
}

interface CheckboxGroupProps {
  options: { value: string; label: string }[];
  values: string[];
  onChange: (values: string[]) => void;
  name?: string;
}

export function CheckboxGroup({ options, values, onChange, name }: CheckboxGroupProps) {
  const toggle = (val: string) => {
    if (values.includes(val)) onChange(values.filter((v) => v !== val));
    else onChange([...values, val]);
  };
  
  const generatedName = useId();
  const groupName = name || generatedName;

  return (
    <fieldset className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {options.map((opt) => {
        const checked = values.includes(opt.value);
        return (
          <label
            key={opt.value}
            className={`flex cursor-pointer select-none items-center gap-4 rounded-sm border p-5 transition-colors focus-within:ring-2 focus-within:ring-[var(--accent)] focus-within:ring-offset-2 focus-within:ring-offset-[var(--bg-dark)] ${
              checked
                ? 'border-[var(--accent)] bg-[var(--panel-bg)]'
                : 'border-[var(--panel-border)] bg-transparent hover:bg-[var(--panel-bg)]'
            }`}
          >
            <input
              type="checkbox"
              name={groupName}
              className="sr-only"
              value={opt.value}
              checked={checked}
              onChange={() => toggle(opt.value)}
            />
            <div aria-hidden="true" className={`flex h-4 w-4 items-center justify-center border-2 ${checked ? 'border-[var(--accent)] bg-[var(--accent)] text-black' : 'border-[var(--text-muted)]'}`}>
              {checked && <Check size={12} strokeWidth={4} />}
            </div>
            <span className={`text-sm font-semibold ${checked ? 'text-white' : 'text-[var(--text-main)]'}`}>{opt.label}</span>
          </label>
        );
      })}
    </fieldset>
  );
}

interface TagInputProps {
  tags: string[];
  onChange: (tags: string[]) => void;
  placeholder?: string;
  suggestedTags?: string[];
  id?: string;
}

export function TagInput({ tags, onChange, placeholder = 'Type and press enter...', suggestedTags = [], id }: TagInputProps) {
  const [inputValue, setInputValue] = useState('');
  const generatedId = useId();
  const inputId = id || generatedId;

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = inputValue.trim();
      if (newTag && !tags.includes(newTag)) {
        onChange([...tags, newTag]);
        setInputValue('');
      }
    } else if (e.key === 'Backspace' && !inputValue && tags.length > 0) {
      onChange(tags.slice(0, -1));
    }
  };

  const removeTag = (tagToRemove: string) => {
    onChange(tags.filter((t) => t !== tagToRemove));
  };
  
  const addSuggested = (tag: string) => {
    if (!tags.includes(tag)) onChange([...tags, tag]);
  };

  return (
    <div className="space-y-3">
      <div className="flex min-h-[56px] flex-wrap items-center gap-2 border border-[var(--panel-border)] bg-transparent p-3 transition-colors focus-within:border-[var(--accent)] focus-within:ring-1 focus-within:ring-[var(--accent)]">
        {tags.map((tag) => (
          <span key={tag} className="flex items-center gap-2 bg-[var(--panel-bg)] border border-[var(--panel-border)] px-3 py-1.5 text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
            {tag}
            <button
              type="button"
              className="mt-0.5 p-0.5 text-[var(--text-muted)] hover:text-white rounded focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
              onClick={() => removeTag(tag)}
              aria-label={`Remove tag ${tag}`}
            >
              <X size={14} />
            </button>
          </span>
        ))}
        <input
          id={inputId}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={tags.length === 0 ? placeholder : ''}
          aria-label={placeholder}
          className="flex-1 min-w-[120px] bg-transparent text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)] font-mono text-sm py-1.5"
        />
      </div>
      
      {suggestedTags.length > 0 && (
        <fieldset className="flex flex-wrap gap-2">
          <legend className="sr-only">Suggested tags</legend>
          <span aria-hidden="true" className="text-[10px] uppercase tracking-widest text-[var(--text-muted)] mt-2 mr-1">Suggestions:</span>
          {suggestedTags.filter(t => !tags.includes(t)).map(tag => (
            <button
              key={tag}
              type="button"
              onClick={() => addSuggested(tag)}
              aria-label={`Add suggested tag ${tag}`}
              className="border border-[var(--panel-border)] px-3 py-1.5 text-xs font-mono text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--text-main)] transition-colors uppercase rounded focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:ring-offset-2 focus:ring-offset-[var(--bg-dark)]"
            >
              + {tag}
            </button>
          ))}
        </fieldset>
      )}
    </div>
  );
}

export function TextArea({ value, onChange, placeholder, id }: { value: string, onChange: (v: string) => void, placeholder?: string, id?: string }) {
  return (
    <textarea
      id={id}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={placeholder}
      rows={4}
      className="w-full border border-[var(--panel-border)] bg-transparent p-5 text-[var(--text-main)] font-mono text-sm outline-none transition-colors focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)] placeholder:text-[var(--text-muted)] resize-y min-h-[120px]"
    />
  )
}
