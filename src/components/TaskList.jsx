import TaskItem from './TaskItem.jsx'

export default function TaskList({
  tasks,
  isMutating,
  mutatingTaskId,
  onDelete,
  onToggleCompleted,
}) {
  if (!tasks || tasks.length === 0) {
    return <div className="muted">No tasks yet.</div>
  }

  return (
    <table className="table" aria-label="Tasks">
      <thead>
        <tr>
          <th style={{ width: '45%' }}>Task</th>
          <th style={{ width: '20%' }}>Status</th>
          <th style={{ width: '35%' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            busy={isMutating && mutatingTaskId === task.id}
            onDelete={onDelete}
            onToggleCompleted={onToggleCompleted}
          />
        ))}
      </tbody>
    </table>
  )
}

