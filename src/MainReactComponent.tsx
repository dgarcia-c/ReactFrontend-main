// src/ReactComponent.jsx
import Complexone from 'components/Complexone/Complexone';
import Testcomponent from 'components/Testcomponent/Testcomponent';
import { useState } from 'react';

function MainReactComponent({ initialCount = 0, title = 'Default Title' }) {
  const [count, setCount] = useState(Number(initialCount));

  const handleClick = () => {
    setCount(prev => prev + 1);
  };

  return (
    <><div>
      <h1>{title}</h1>
      <p>This is a Web Component integrated in ASP.NET Core.</p>
      <p>Counter: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
    <div>
        <Testcomponent />
    </div>
    <div>
        <Complexone />
    </div></>
  );
}

export default MainReactComponent;
