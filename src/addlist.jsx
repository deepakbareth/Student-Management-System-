// addlist.js
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Addlist({ setuserdata }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [marks, setMarks] = useState("");
  const navigate = useNavigate();

  function btnfunc() {
    if (!name.trim()) {
      alert("Name cannot be empty!");
      return;
    }
    
    const newUser = { 
      name, 
      age: age || 0, 
      marks: marks || 0 
    };
    
    setuserdata(prev => [...prev, newUser]);
    setName("");
    setAge("");
    setMarks("");
    navigate("/");
  }

  return (
    <div className="add-form-container">
      <h2>Add New Student</h2>
      <div className="add-form">
        <div className="form-group">
          <label>Name:</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Enter name" 
          />
        </div>
        <div className="form-group">
          <label>Age:</label>
          <input 
            type="Number" 
            value={age} 
            onChange={(e) => setAge(e.target.value)} 
            placeholder="Enter age" 
          />
        </div>
        <div className="form-group">
          <label>Marks:</label>
          <input 
            type="Number" 
            value={marks} 
            onChange={(e) => setMarks(e.target.value)} 
            placeholder="Enter marks" 
          />
        </div>
        <div className="form-actions">
          <button className="btn-add" onClick={btnfunc}>Add Student</button>
          <button className="btn-cancel" onClick={() => navigate("/")}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default Addlist;    // deepseek