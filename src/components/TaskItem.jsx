export default function TaskItem({ task, busy, onDelete, onToggleCompleted }) {
  const status = String(task.status ?? '')
  const completed = status === 'done'
  const statusClass =
    status === 'done'
      ? 'statusDone'
      : status === 'in_progress'
        ? 'statusInProgress'
        : 'statusOpen'

  const nextActionLabel = completed ? 'Reopen' : 'Mark done'

  return (
    <tr>
      <td>
        <div style={{ fontWeight: 700 }}>{task.title}</div>
        <div style={{ marginTop: 6, color: '#4b5563' }}>{task.description}</div>
      </td>
      <td>
        <span className={`statusPill ${statusClass}`}>{status.replace('_', ' ')}</span>
      </td>
      <td>
        <div className="row" style={{ justifyContent: 'flex-end' }}>
          <button
            className="btn btnPrimary"
            type="button"
            onClick={() => onToggleCompleted(task)}
            disabled={busy}
            title="Update task status"
          >
            {busy ? 'Updating...' : nextActionLabel}
          </button>
          <button
            className="btn btnDanger"
            type="button"
            onClick={async () => {
              const ok = window.confirm('Delete this task?')
              if (!ok) return
              await onDelete(task.id)
            }}
            disabled={busy}
            style={{ marginLeft: 10 }}
          >
            {busy ? 'Working...' : 'Delete'}
          </button>
        </div>
      </td>
    </tr>
  )
}

