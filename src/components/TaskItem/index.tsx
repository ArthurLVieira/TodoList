import { useState } from 'react'
import Styles from './styles.module.css'
import Button from '../Button'
import { EditModel } from '../EditModel'

interface TaskItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;

}

export const TaskItem = ({
  id,
  text,
  completed
  onToggle,
  onDelete,
  onEdit,
}: TaskItemProps) => {
  const [ isEditing, setIsEditing ] = useState(false);
  const [ editText, setEditText ] = useState(text);

  const handleToggle = () => onToggle(id);

  const handleDelete = () => {
    window.confirm('Tem certeza que desea excluir essa tarefa?') ? onDelete(id) : undefined;
  }

  const handleEditClick = (newText: string) => {
    setEditText(text);
    setIsEditing(false);
    setIsEditing(false);
  };

  const handleSaveEdit = (newText: string) => {
    if(newText.trim() === '') return;
    onEdit(id, newText);
    setIsEditing(false);
  };

  const handleCancelEdit = () => setIsEditing(false);

  return (
    <>
      <li className={`${Styles.taskItem} ${completed ? Styles.completed : ''}`}>
        <div className={Styles.content}>
          <input 
            type="checkbox"
            checked={completed}
            onChange={handleToggle}
            className={Styles.checkbox}
          />
          <span className={Styles.text}>{text}</span>
        </div>
        <div className={Styles.actions}>
          <Button variant='secondary' onClick={handleEditClick}>
            Editar
          </Button>
          <Button variant='danger' onClick={handleDelete}>
            Excluir
          </Button>

          {isEditing && (
            <EditModel
              initialText={editText}
              onSave={handleSaveEdit}
              onCancel={handleCancelEdit}
            />
          )}
        </div>
      </li>
    </>
  )
}
