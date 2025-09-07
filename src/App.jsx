// App.js
import { useState } from 'react';
import { Routes, Route, Link } from "react-router-dom";
import Home from './home';
import Addlist from './addlist';
import './App.css';

function App() {
  const [data, setdata] = useState([]);
  
  return (
    <div className="App">
      <nav className="navigation">
        <Link to="/">Home</Link>
        <Link to="/addlist">Add User</Link>
      </nav>
      
      <Routes>
        <Route path="/addlist" element={<Addlist setuserdata={setdata} />} />
        <Route path="/" element={<Home name={data} />} />
      </Routes>
    </div>
  );
}

export default App;       //deepseek