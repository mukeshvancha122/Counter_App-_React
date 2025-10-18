import logo from './logo.svg';
import './App.css';
import { useEffect, useState } from 'react';

function App() {
  const[count,setCount]= useState(() =>{
    const savedCount= localStorage.getItem("countValue")
    return savedCount ? JSON.parse(savedCount) : 0;
  });

  useEffect(() => {
    localStorage.setItem("countValue", JSON.stringify(count))
  }, [count])

  const handleRefresh =() =>{
    setCount(0);
    localStorage.removeItem("countValue");
  }

  return (
    <div className='App'>
      <h1 className='heading'>Counter App</h1>
      <button onClick={handleRefresh}> refresh </button>
      <div className='counterContainer'>
        <button className='btnIncrement' onClick={()=> setCount(count-1)}>-</button>
        <span className='count'>{count>=0? count:0}</span>
        <button className='btnDecrement'onClick={()=> setCount(count+1)}>+</button> 
      </div>

    </div>
  );
}

export default App;
