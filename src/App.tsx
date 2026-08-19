import './styles/global.css'
import './styles/theme.css'
import { Container } from './components/Container';
import Button from './components/Button'
import TaskInput from './components/TaskInput';
import { useState } from 'react';

function App() {

  const [ tasks, setTasks ] = useState('');

const handleAddTask = (text: string) => {
  const newTask = { id: Date.now(), text, completed: false };
  setTasks(prev => [...prev, newTask]);
};

  return (
    <>
      <Container>
        <Button>
          <p>Salvar</p>
        </Button>
      </Container>

      <Container>
        <TaskInput onAdd={handleAddTask} />
      </Container>
      
    </>
  );
}

export default App;
