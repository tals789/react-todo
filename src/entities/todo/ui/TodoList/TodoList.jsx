import { useContext } from 'react'
import { TodoItem, TasksContext } from "@/entities/todo"

const TodoList = ({ styles }) => {
  const {
    tasks,
    filteredTasks
  } = useContext(TasksContext)

  const hasTasks = tasks.length > 0
  const isEmptyFilteredTasks = filteredTasks?.length === 0

  if (!hasTasks) {
    return <div className={styles.emptyMessage}>Список дел пуст. Добавьте задачу</div>
  }

  if (hasTasks && isEmptyFilteredTasks) {
    return <div className={styles.emptyMessage}>В результате поиска задачи не найдены</div>
  }

  return (
    <ul className={styles.list}>
      {(filteredTasks ?? tasks).map(({ id, title, isDone }) => (
        <TodoItem
          className={styles.item}
          id={id}
          title={title}
          isDone={isDone}
          key={id}
        />
      ))}
    </ul>
  )
}

export default TodoList