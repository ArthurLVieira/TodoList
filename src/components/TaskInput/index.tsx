import React, { useState, FormEvent, ChangeEvent } from 'react';
import styles from './styles.module.css';
import Button from '../Button/index';

interface TaskInputProps {
  onAdd: (text: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

const TaskInput: React.FC<TaskInputProps> = ({
  onAdd,
  placeholder = 'Digite uma tarefa...',
  disabled = false,
}) => {
  const [text, setText] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedText = text.trim();
    if (trimmedText === '') return;
    onAdd(trimmedText);
    setText('');
  };

  return (
    <form className={styles.taskInputForm} onSubmit={handleSubmit}>
      <input
        type="text"
        className={styles.taskInput}
        value={text}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        aria-label="Nova tarefa"
      />
      <Button
        type="submit"
        disabled={disabled || text.trim() === ''}
        className={styles.addButton}
      >
        Adicionar
      </Button>
    </form>
  );
};

export default TaskInput;