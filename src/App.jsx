// src/App.jsx
import { useState, useEffect } from 'react'
import Loading from './Loading'
import Layout from './Layout'
import ProjectManagementDashboard from './pages/ProjectManagementDashboard'
import { TasksProvider } from "./context/TasksContext";

function App() {
  const [data, setData] = useState(null)

  useEffect(() => {
    // Simulate API/data loading
    const timer = setTimeout(() => {
      setData({ message: 'Data Loaded' })
    }, 2000)

    return () => clearTimeout(timer) // Cleanup on unmount
  }, [])

  if (!data) {
    return <Loading /> // Loading screen while data is being fetched
  }

  return (
    <Layout>
       <TasksProvider>
      <ProjectManagementDashboard />
     
      </TasksProvider>
    </Layout>
  )
}

export default App