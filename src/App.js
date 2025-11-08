import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CompteList from './components/CompteList';
import CompteForm from './components/CompteForm';
import API_BASE_URL from './config';

function App() {
  const [comptes, setComptes] = useState([]);

  const fetchComptes = () => {
    axios.get(`${API_BASE_URL}/comptes`)
      .then(response => setComptes(response.data))
      .catch(error => console.error(error));
  };

  useEffect(() => {
    fetchComptes();
  }, []);

  return (
    <div>
      <CompteForm onCompteAdded={fetchComptes} />
      <CompteList comptes={comptes} />
    </div>
  );
}

export default App;