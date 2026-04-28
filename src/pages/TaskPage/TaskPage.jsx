import { useEffect, useState } from 'react'
import tasksAPI from '../../shared/api/tasks'

const TaskPage = (props) => {
  const {
    params
  } = props

  const taskId = params.id

  const [task, setTask] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    tasksAPI.getById(taskId)
      .then((taskData) => {
        setTask(taskData)
        setHasError(false)
      })
      .catch(() => {
        setHasError(true)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  if (isLoading) {
    return <div>Loding...</div>
  }

  if (hasError) {
    return <div>Task Not Found</div>
  }

  return (
    <div>
      <h1>{task.title}</h1>
      {task.isDone ? 'Task is complete' : 'Task is not complete'}
    </div>
  )
}

export default TaskPage