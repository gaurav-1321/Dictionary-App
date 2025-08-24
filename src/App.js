import { createContext, useState } from 'react';
import './App.css';
import Header from './components/Header';
import ResultList from './components/ResultList';
export const inputcontext=createContext();
function App() {
  const [inputvalue,setinputvalue]=useState("");
   console.log(inputvalue);
  const value={
    inputvalue,setinputvalue
  }
  return (
    <inputcontext.Provider value={value}>
 <div className="App">
  <Header/>
  <ResultList/>
    </div>
    </inputcontext.Provider>
   
  );
}

export default App;
