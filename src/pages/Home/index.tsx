import type React from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import type { Task } from '../../components/TaskList';
import { Form } from 'react-router';
import TaskInput from '../../components/TaskInput';
import TaskList from '../../components/TaskList';

const Home: React.FC = () => {
  const [tasks, setTasks] = useLocalStorage<Task[]>('tasks', []);

  const addTask = (text: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      completed: false,
    };
    setTasks([...tasks, newTask]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id: string, newText: string) => {
    setTasks(
      tasks.map(task => (task.id === id ? { ...task, text: newText } : task)),
    );
  };

  return (
    <Form>
      <h1>Lista de Tarefas</h1>
      <TaskInput onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />
    </Form>
  );
};

export default Home;
