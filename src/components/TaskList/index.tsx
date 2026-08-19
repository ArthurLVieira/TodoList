import React from 'react'
import Styles from './styles.module.css'
import { TaskItem } from '../TaskItem';

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggle,
  onDelete,
  onEdit
}) => {
  if(tasks.length === 0) {
    return(
      <div className={Styles.emptyState}>
        <p>Nenhuma tarefa cadastrada. Adicione uma acima!</p>
      </div>
    );
  }

  return (
    <u className={Styles.taskList}>
      {tasks.map((task) => (
        <TaskItem 
          key={task.id}
          id={task.id}
          text={task.text}
          completed={task.completed}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </u>
  )
}


export default TaskList;