import { useCallback, useEffect, useMemo, useState } from 'react'
import * as tasksApi from '../api/tasksApi.js'

const STATUS_DONE = 'done'
const STATUS_OPEN = 'open'

export function useTasks() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [isCreating, setIsCreating] = useState(false)
  const [mutatingTaskId, setMutatingTaskId] = useState(null)
  const [isMutating, setIsMutating] = useState(false)

  const canMutate = useMemo(() => !isMutating, [isMutating])

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await tasksApi.listTasks()
      setTasks(Array.isArray(data) ? data : [])
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const createTask = useCallback(
    async ({ title, description }) => {
      if (isCreating) return false
      setIsCreating(true)
      setError('')
      try {
        await tasksApi.createTask({ title, description })
        await refresh()
        return true
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to create task')
        return false
      } finally {
        setIsCreating(false)
      }
    },
    [isCreating, refresh],
  )

  const deleteTask = useCallback(
    async (id) => {
      if (!canMutate) return
      setIsMutating(true)
      setMutatingTaskId(id)
      setError('')
      try {
        await tasksApi.deleteTask(id)
        await refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to delete task')
      } finally {
        setIsMutating(false)
        setMutatingTaskId(null)
      }
    },
    [canMutate, refresh],
  )

  const toggleCompleted = useCallback(
    async (task) => {
      if (!canMutate) return
      setIsMutating(true)
      setMutatingTaskId(task.id)
      setError('')
      try {
        const nextStatus = task.status === STATUS_DONE ? STATUS_OPEN : STATUS_DONE
        await tasksApi.updateTaskStatus(task.id, nextStatus)
        await refresh()
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to update task')
      } finally {
        setIsMutating(false)
        setMutatingTaskId(null)
      }
    },
    [canMutate, refresh],
  )

  return {
    tasks,
    loading,
    error,
    createTask,
    deleteTask,
    toggleCompleted,
    isCreating,
    mutatingTaskId,
    isMutating,
    refresh,
  }
}

