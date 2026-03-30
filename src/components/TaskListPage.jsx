import { useMemo } from 'react'
import { useTasks } from '../hooks/useTasks.js'
import TaskForm from './TaskForm.jsx'
import TaskList from './TaskList.jsx'

export default function TaskListPage() {
  const {
    tasks,
    loading,
    error,
    createTask,
    deleteTask,
    toggleCompleted,
    isCreating,
    isMutating,
    mutatingTaskId,
    refresh,
  } = useTasks()

  const topErrorBanner = useMemo(() => {
    if (!error) return null
    return (
      <div className="banner bannerError" role="alert" style={{ marginBottom: 12 }}>
        {error}
      </div>
    )
  }, [error])

  return (
    <div>
      {topErrorBanner}

      <div className="grid2">
        <div className="card">
          <h2 style={{ margin: '0 0 10px' }}>Create task</h2>
          <TaskForm
            onCreate={createTask}
            isSubmitting={isCreating}
          />
        </div>

        <div className="card">
          <div className="row" style={{ justifyContent: 'space-between', marginBottom: 10 }}>
            <h2 style={{ margin: 0 }}>Tasks</h2>
            <button className="btn" type="button" onClick={refresh} disabled={loading}>
              {loading ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
          {loading ? <div className="muted">Loading...</div> : null}
          {!loading ? (
            <TaskList
              tasks={tasks}
              isMutating={isMutating}
              mutatingTaskId={mutatingTaskId}
              onDelete={deleteTask}
              onToggleCompleted={toggleCompleted}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}

