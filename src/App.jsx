import { useAuth } from './hooks/useAuth.js'
import TaskListPage from './components/TaskListPage.jsx'
import './styles/app.css'
import AuthPage from './components/AuthPage.jsx'

export default function App() {
  const { token, logout } = useAuth()

  if (!token) {
    return <AuthPage />
  }

  return (
    <div className="app">
      <header className="appHeader">
        <div>
          <h1 className="appTitle">Tasks</h1>
          <div className="appSubtitle">Create, delete, and mark tasks as completed.</div>
        </div>
        <button className="btn btnDanger" type="button" onClick={logout}>
          Logout
        </button>
      </header>
      <TaskListPage />
    </div>
  )
}
