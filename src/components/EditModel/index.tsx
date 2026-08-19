import type React from 'react'
import { useEffect, useRef, useState } from 'react'
import styles from './styles.module.css'

interface EditModelProps {
  isOpen: boolean;
  initialText: string;
  onSave: (newText: string) => void;
  onCancel: () => void;
}

export const EditModel: React.FC<EditModelProps> = ({
  isOpen,
  initialText,
  onSave,
  onCancel,
}) => {
  const [text, setText] = useState(initialText);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setText(initialText);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, initialText]);

  const handleSave = () => {
    const trimmed = text.trim();
    if (trimmed === '') {
      alert('A tarefa não pode estar vazia!');
      return;
    }
    onSave(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Espace') onCancel();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <h2 className={styles.title}>Editar Tarefa</h2>
        <input
          ref={inputRef}
          type='text'
          className={styles.input}
          value={text}
          onChange={e => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder='Digite o novo texto...'
        />
        <div className={styles.actions}>
          <button className={styles.cancelButton} onClick={onCancel}>
            Cancelar
          </button>
          <button className={styles.saveButton} onClick={handleSave}>
            Salvar
          </button>
        </div>
      </div>
    </div>
  );
};
