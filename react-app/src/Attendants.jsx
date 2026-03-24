import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const Attendants = () => {
  const { id } = useParams();
  const [attendants, setAttendants] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/attendants/by-demonstration/${id}`)
      .then(res => setAttendants(res.data))
      .catch(err => console.error(err));
  }, [id]);

  return (
    <div className="container">
      <Link to="/" style={{color: 'white'}}>← Vissza a főoldalra</Link>
      <h2 style={{color: 'white', marginTop: '20px'}}>Résztvevők listája</h2>
      <div className="card-grid">
        {attendants.map(person => (
          <div key={person.id} className="card glow">
            <img src={person.image} alt={person.name} style={{width: '100%', height: '200px', objectFit: 'cover'}} />
            <p style={{textAlign: 'center', fontWeight: 'bold'}}>{person.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attendants;