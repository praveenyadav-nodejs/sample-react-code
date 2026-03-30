import { useMemo, useState } from 'react'

function trimOrEmpty(v) {
  return String(v ?? '').trim()
}

function validate({ title, description }) {
  const errors = {}
  const t = trimOrEmpty(title)
  const d = trimOrEmpty(description)

  if (!t) errors.title = 'Title is required.'
  if (t && t.length > 120) errors.title = 'Title must be 120 characters or less.'
  if (!d) errors.description = 'Description is required.'
  if (d && d.length > 2000) errors.description = 'Description must be 2000 characters or less.'

  return errors
}

export default function TaskForm({ onCreate, isSubmitting }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const canSubmit = useMemo(() => {
    return !isSubmitting
  }, [isSubmitting])

  async function handleSubmit(e) {
    e.preventDefault()

    const nextErrors = validate({ title, description })
    setFieldErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const ok = await onCreate({
      title: trimOrEmpty(title),
      description: trimOrEmpty(description),
    })

    if (ok) {
      setFieldErrors({})
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <div className="label">Title</div>
        <input
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Draft API docs"
          disabled={!canSubmit}
        />
        {fieldErrors.title ? <div className="error">{fieldErrors.title}</div> : null}
      </div>

      <div className="field" style={{ marginTop: 10 }}>
        <div className="label">Description</div>
        <textarea
          className="textarea"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="What needs to be done?"
          disabled={!canSubmit}
        />
        {fieldErrors.description ? (
          <div className="error">{fieldErrors.description}</div>
        ) : null}
      </div>

      <div style={{ marginTop: 12, display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn btnPrimary" type="submit" disabled={!canSubmit}>
          {isSubmitting ? 'Creating...' : 'Create'}
        </button>
      </div>
    </form>
  )
}

