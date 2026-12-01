import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { AlertCircle, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/cn'

interface FieldShellProps {
  id: string
  label: string
  required?: boolean
  hint?: ReactNode
  error?: string
  children: ReactNode
  className?: string
}

export const describedBy = (id: string, hint?: unknown, error?: string) =>
  [hint ? `${id}-hint` : '', error ? `${id}-error` : ''].filter(Boolean).join(' ') || undefined

export const FieldShell = ({ id, label, required, hint, error, children, className }: FieldShellProps) => (
  <div className={cn('flex flex-col', className)}>
    <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-3 text-sm font-semibold text-ink">
      <span>
        {label}
        {required && (
          <span aria-hidden className="ml-0.5 text-brass-700">
            *
          </span>
        )}
      </span>
      {!required && <span className="text-xs font-normal text-steel">Optional</span>}
    </label>
    {children}
    {hint && !error && (
      <p id={`${id}-hint`} className="mt-1.5 text-[0.8125rem] leading-snug text-steel">
        {hint}
      </p>
    )}
    {error && (
      <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] font-medium leading-snug text-error">
        <AlertCircle aria-hidden className="mt-px size-3.5 shrink-0" />
        {error}
      </p>
    )}
  </div>
)

const controlBase =
  'w-full rounded-[2px] border bg-white px-3.5 text-[1rem] text-ink placeholder:text-steel/70 transition-[border-color,box-shadow] duration-150 focus:outline-none focus-visible:outline-none focus:border-ink focus:shadow-[0_0_0_3px_rgb(184_149_90/0.35)]'

const stateClass = (error?: string) => (error ? 'border-error' : 'border-ink/20 hover:border-ink/40')

type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id'> & {
  id: string
  label: string
  hint?: ReactNode
  error?: string
  shellClassName?: string
}

export const TextField = ({ id, label, hint, error, required, shellClassName, className, ...rest }: InputProps) => (
  <FieldShell id={id} label={label} hint={hint} error={error} required={required} className={shellClassName}>
    <input
      id={id}
      name={id}
      aria-invalid={error ? true : undefined}
      aria-required={required || undefined}
      aria-describedby={describedBy(id, hint, error)}
      className={cn(controlBase, 'h-12', stateClass(error), className)}
      {...rest}
    />
  </FieldShell>
)

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id'> & {
  id: string
  label: string
  hint?: ReactNode
  error?: string
  placeholder?: string
  options: readonly { value: string; label: string }[]
  shellClassName?: string
}

export const SelectField = ({
  id,
  label,
  hint,
  error,
  required,
  placeholder = 'Select…',
  options,
  shellClassName,
  className,
  ...rest
}: SelectProps) => (
  <FieldShell id={id} label={label} hint={hint} error={error} required={required} className={shellClassName}>
    <div className="relative">
      <select
        id={id}
        name={id}
        aria-invalid={error ? true : undefined}
        aria-required={required || undefined}
        aria-describedby={describedBy(id, hint, error)}
        className={cn(controlBase, 'h-12 appearance-none pr-10', stateClass(error), className)}
        {...rest}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-steel" />
    </div>
  </FieldShell>
)

type TextAreaProps = Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> & {
  id: string
  label: string
  hint?: ReactNode
  error?: string
  shellClassName?: string
}

export const TextAreaField = ({ id, label, hint, error, required, shellClassName, className, ...rest }: TextAreaProps) => (
  <FieldShell id={id} label={label} hint={hint} error={error} required={required} className={shellClassName}>
    <textarea
      id={id}
      name={id}
      aria-invalid={error ? true : undefined}
      aria-required={required || undefined}
      aria-describedby={describedBy(id, hint, error)}
      className={cn(controlBase, 'min-h-32 resize-y py-3 leading-relaxed', stateClass(error), className)}
      {...rest}
    />
  </FieldShell>
)
