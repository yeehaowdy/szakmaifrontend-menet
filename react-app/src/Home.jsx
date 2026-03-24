import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const [demos, setDemos] = useState([]);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/api/demonstrations')
      .then(res => setDemos(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleSearch = (e) => {
    if (e.key === 'Enter' && search.trim()) {
      navigate(`/search/${search}`);
    }
  };

  return (
    <div>
      <nav className="navbar">
        <Link to="/" style={{color: 'white', fontSize: '24px'}}>🏠 Home</Link>
        <input 
          type="text" 
          placeholder="Keresés..." 
          className="search-input"
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleSearch}
        />
      </nav>

      <div className="container home-hero">
        <h1 style={{textAlign: 'center', color: 'white'}}>Felvonulások 2026</h1>
        <div className="card-grid">
          {demos.map(demo => (
            <div key={demo.id} className="card glow glow-1" onClick={() => navigate(`/attendants/${demo.id}`)}>
              <img src={demo.image} alt={demo.name} style={{width: '100%', borderRadius: '8px'}} />
              <h3>{demo.name}</h3>
              <p>{demo.date} - {demo.party}</p>
              <p>Létszám: {demo.count.toLocaleString()} fő</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;