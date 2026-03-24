import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const SearchResult = () => {
  const { word } = useParams();
  const [results, setResults] = useState([]);

  useEffect(() => {
    axios.get(`http://localhost:3000/api/marching/by-search/${word}`)
      .then(res => setResults(res.data))
      .catch(err => console.error(err));
  }, [word]);

  return (
    <div className="container">
      <Link to="/" style={{color: 'white'}}>← Vissza</Link>
      <h2 style={{color: 'white'}}>Keresési találatok: "{word}"</h2>
      {results.length === 0 ? (
        <p style={{color: 'white'}}>Nincs találat.</p>
      ) : (
        <div className="card-grid">
          {results.map((res, index) => (
            <div key={index} className="card glow">
              <h4>{res.attendant_name}</h4>
              <p>Esemény: {res.demonstration_name}</p>
              <p>Párt: {res.party}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResult;