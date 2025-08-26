import React, { useState } from 'react';
import './Complexone.css';

interface ComplexoneProps {
  title?: string;
  initialCount?: number;
}

const Complexone: React.FC<ComplexoneProps> = ({ title = 'Contador', initialCount = 0 }) => {
  const [count, setCount] = useState(initialCount);

  return (
    <div className='Complexone'>
      <div className='container'>
        <h2>{title}</h2>
      <p>Valor actual: {count}</p>
      <button onClick={() => setCount(count + 1)}>Incrementar</button>
      </div>
      
    </div>
  );
};

export default Complexone;
