import { request } from './httpClient.js'

// Task shape returned by NestJS `TasksController` / `Tasks` entity:
// { id, title, description, status }

export async function listTasks() {
  return request('/tasks')
}

export async function createTask({ title, description }) {
  return request('/tasks', {
    method: 'POST',
    body: { title, description },
  })
}

export async function deleteTask(id) {
  await request(`/tasks/${encodeURIComponent(id)}`, { method: 'DELETE' })
}

export async function updateTaskStatus(id, status) {
  return request(`/tasks/${encodeURIComponent(id)}/status`, {
    method: 'PATCH',
    body: { status },
  })
}

