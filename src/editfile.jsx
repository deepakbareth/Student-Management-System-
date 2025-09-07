// editfile.js
import { useEffect, useState } from "react";

function Editfile({ setArrOfData, initialData, onCancel }) {
  const [editname, setEditname] = useState("");
  const [editage, setEditage] = useState("");
  const [editmarks, setEditmarks] = useState("");

  useEffect(() => {
    setEditname(initialData.name);
    setEditage(initialData.age);
    setEditmarks(initialData.marks);
  }, [initialData]);

  function savefunc() {
    if (!editname.trim()) {
      alert("Name cannot be empty!");
      return;
    }
    
    let newarr = {
      name: editname,
      age: editage,
      marks: editmarks
    };
    setArrOfData(newarr);
  }

  return (
    <div className="edit-modal">
      <div className="edit-form">
        <h3>Edit Student Details</h3>
        <div className="form-group">
          <label>Name:</label>
          <input 
            type="text" 
            value={editname} 
            onChange={(e) => setEditname(e.target.value)} 
            placeholder="Enter Name" 
          />
        </div>
        <div className="form-group">
          <label>Age:</label>
          <input 
            type="Number" 
            value={editage} 
            onChange={(e) => setEditage(e.target.value)} 
            placeholder="Enter age" 
          />
        </div>
        <div className="form-group">
          <label>Marks:</label>
          <input 
            type="Number" 
            value={editmarks} 
            onChange={(e) => setEditmarks(e.target.value)} 
            placeholder="Enter marks" 
          />
        </div>
        <div className="form-actions">
          <button className="btn-save" onClick={savefunc}>Save</button>
          <button className="btn-cancel" onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default Editfile;     //deepseek