// home.js
import { useEffect, useState } from "react";
import details from "./data";
import Editfile from "./editfile";

function Home({ name }) {
  const [mydetails, setmydetails] = useState(details);
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    if (name && name.length > 0) {
      setmydetails(prev => [...prev, ...name]);
    }
  }, [name]);

  function editfunc(index) {
    setEditIndex(index);
  }

  function saveEditedData(updated) {
    setmydetails(prev =>
      prev.map((item, idx) =>
        idx === editIndex ? { ...item, ...updated } : item
      )
    );
    setEditIndex(null);
  }

  function cancelEdit() {
    setEditIndex(null);
  }

  return (
    <div className="home-container">
      <h1>Student Management System</h1>
      
      <div className="table-header">
        <div className="col-name">Name</div>
        <div className="col-age">Age</div>
        <div className="col-marks">Marks</div>
        <div className="col-actions">Actions</div>
      </div>

      {mydetails.length === 0 ? (
        <p className="no-data">No students found. Add some students!</p>
      ) : (
        mydetails.map((detail, idx) => (
          <div key={detail.id || idx} className="student-row">
            <div className="col-name">{detail.name}</div>
            <div className="col-age">{detail.age}</div>
            <div className="col-marks">{detail.marks}</div>
            <div className="col-actions">
              <button 
                className="btn-delete"
                onClick={() => {
                  setmydetails(pre => pre.filter(item => (item.id !== detail.id)));
                }}
              >
                Delete
              </button>
              <button 
                className="btn-edit"
                onClick={() => editfunc(idx)}
              >
                Edit
              </button>
            </div>
          </div>
        ))
      )}
      
      {editIndex !== null && (
        <Editfile 
          initialData={mydetails[editIndex]} 
          setArrOfData={saveEditedData}
          onCancel={cancelEdit}
        />
      )}
    </div>
  );
}

export default Home;    //deepseek