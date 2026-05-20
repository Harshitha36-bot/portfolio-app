import React, { useState } from 'react';

function App() {
  // 1. Setup State for the form
  const [employee, setEmployee] = useState({
    name: '',
    role: '',
    bio: '',
    skills: ''
  });

  // 2. Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  return (
    <div style={{ background:'purple', display: 'flex', gap: '40px', padding: '40px', fontFamily: 'sans-serif' }}>
      
      {/* LEFT SIDE: The Form */}
      <div style={{ flex: 1, border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
        <h2>Employee Details</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input name="name" placeholder="Full Name" onChange={handleChange} style={inputStyle} />
          <input name="role" placeholder="Job Title" onChange={handleChange} style={inputStyle} />
          <textarea name="bio" placeholder="Short Bio" onChange={handleChange} style={{...inputStyle, height: '80px'}} />
          <input name="skills" placeholder="Skills (e.g. React, Python)" onChange={handleChange} style={inputStyle} />
        </div>
      </div>

      {/* RIGHT SIDE: The Portfolio Preview */}
      <div style={{ flex: 1, background: '#f9f9f9', padding: '30px', borderRadius: '15px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
        <p style={{ color: '#007bff', fontWeight: 'bold', margin: 0 }}>{employee.role || "Job Title"}</p>
        <h1 style={{ marginTop: '5px' }}>{employee.name || "Employee Name"}</h1>
        <hr />
        <h3>About Me</h3>
        <p>{employee.bio || "The employee bio will appear here..."}</p>
        
        <h3>Technical Skills</h3>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {employee.skills.split(',').map((skill, index) => (
            skill.trim() && <span key={index} style={chipStyle}>{skill.trim()}</span>
          ))}
        </div>
      </div>
      
    </div>
  );
}

// Simple styles
const inputStyle = { padding: '10px', borderRadius: '4px', border: '1px solid #ccc' };
const chipStyle = { background: '#333', color: '#fff', padding: '5px 12px', borderRadius: '20px', fontSize: '0.8rem' };

export default App;