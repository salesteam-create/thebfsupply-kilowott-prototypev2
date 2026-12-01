import { useId, useRef, useState, type DragEvent } from 'react'
import { FileText, Paperclip, Trash2, UploadCloud } from 'lucide-react'
import { cn } from '@/lib/cn'
import { track } from '@/lib/analytics'
import { FILE_LIMITS, checkFile, formatBytes } from './schema'

interface FileDropProps {
  files: File[]
  onChange: (files: File[]) => void
  category?: string
}

/**
 * Drag-and-drop file picker. Prototype only: files stay in the browser and are
 * never uploaded (backend required, see CONVERSION_STRATEGY.md section 5).
 */
export const FileDrop = ({ files, onChange, category }: FileDropProps) => {
  const inputId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const [errors, setErrors] = useState<string[]>([])

  const add = (incoming: FileList | null) => {
    if (!incoming) return
    const next = [...files]
    const problems: string[] = []
    for (const file of Array.from(incoming)) {
      if (next.length >= FILE_LIMITS.maxFiles) {
        problems.push(`You can attach up to ${FILE_LIMITS.maxFiles} files.`)
        break
      }
      const problem = checkFile(file)
      if (problem) {
        problems.push(problem)
        continue
      }
      if (next.some((f) => f.name === file.name && f.size === file.size)) continue
      next.push(file)
      track('file_upload_added', {
        file_type: file.name.split('.').pop()?.toLowerCase(),
        file_size_kb: Math.round(file.size / 1024),
        product_category: category,
      })
    }
    setErrors(problems)
    onChange(next)
    if (inputRef.current) inputRef.current.value = ''
  }

  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setDragging(false)
    add(e.dataTransfer.files)
  }

  return (
    <div>
      <p id={`${inputId}-label`} className="mb-2 flex items-baseline justify-between text-sm font-semibold text-ink">
        Plans, drawings or specs
        <span className="text-xs font-normal text-steel">Optional</span>
      </p>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          'relative flex flex-col items-center justify-center gap-3 border border-dashed px-5 py-7 text-center transition-colors',
          dragging ? 'border-signal bg-brass-200/30' : 'border-ink/25 bg-paper/50',
        )}
      >
        <UploadCloud aria-hidden className="size-7 text-signal-700" strokeWidth={1.5} />
        <p className="text-sm text-steel">
          <span className="hidden sm:inline">Drag files here, or </span>
          <label
            htmlFor={inputId}
            className="cursor-pointer font-semibold text-ink underline decoration-signal underline-offset-4 hover:text-signal-700"
          >
            choose files
          </label>
          <input
            ref={inputRef}
            id={inputId}
            type="file"
            multiple
            accept={FILE_LIMITS.extensions.map((e) => `.${e}`).join(',')}
            onChange={(e) => add(e.target.files)}
            aria-describedby={`${inputId}-hint`}
            className="sr-only"
          />
        </p>
        <p id={`${inputId}-hint`} className="text-xs text-steel">
          PDF, DWG, DXF, images or spreadsheets. Up to {FILE_LIMITS.maxFiles} files, 25 MB each.
        </p>
      </div>

      {errors.length > 0 && (
        <ul role="alert" className="mt-2 space-y-1 text-[0.8125rem] font-medium text-error">
          {errors.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      )}

      {files.length > 0 && (
        <ul aria-label="Attached files" className="mt-3 divide-y divide-ink/10 border border-ink/10 bg-white">
          {files.map((file) => (
            <li key={`${file.name}-${file.size}`} className="flex items-center gap-3 px-3 py-2.5 text-sm">
              <FileText aria-hidden className="size-4 shrink-0 text-signal-700" />
              <span className="min-w-0 flex-1 truncate">{file.name}</span>
              <span className="tabular shrink-0 text-xs text-steel">{formatBytes(file.size)}</span>
              <button
                type="button"
                onClick={() => onChange(files.filter((f) => f !== file))}
                aria-label={`Remove ${file.name}`}
                className="-mr-1 flex size-9 shrink-0 items-center justify-center text-steel hover:text-error"
              >
                <Trash2 aria-hidden className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <p className="mt-2 flex items-center gap-1.5 text-xs text-steel">
          <Paperclip aria-hidden className="size-3" />
          Prototype: files stay on your device and are not uploaded.
        </p>
      )}
    </div>
  )
}
