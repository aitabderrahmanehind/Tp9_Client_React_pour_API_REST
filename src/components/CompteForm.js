import React, { useState } from 'react';
import axios from 'axios';
import API_BASE_URL from '../config';

function CompteForm({ onCompteAdded }) {
  // Initialisation de l'état pour stocker les données du formulaire
  const [compte, setCompte] = useState({ solde: '', dateCreation: '', type: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Gestion des changements dans les champs du formulaire
  const handleChange = (e) => {
    setCompte({ ...compte, [e.target.name]: e.target.value });
    setError(''); // Efface l'erreur quand l'utilisateur modifie un champ
  };

  // Gestion de la soumission du formulaire
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!compte.solde || !compte.dateCreation || !compte.type) {
      setError('Tous les champs sont obligatoires');
      return;
    }

    setLoading(true);
    setError('');
    
    console.log('🔵 Données à envoyer:', compte);
    console.log('🔵 URL:', `${API_BASE_URL}/comptes`);
    
    axios.post(`${API_BASE_URL}/comptes`, compte)
      .then((response) => {
        console.log('✅ Réponse du serveur:', response.data);
        alert('Compte ajouté avec succès!');
        onCompteAdded(); // Rafraîchit la liste
        setCompte({ solde: '', dateCreation: '', type: '' }); // Réinitialise le formulaire
        setLoading(false);
      })
      .catch(error => {
        console.error('❌ Erreur complète:', error);
        console.error('❌ Réponse:', error.response);
        console.error('❌ Message:', error.message);
        
        if (error.response) {
          // Le serveur a répondu avec un code d'erreur
          setError(`Erreur serveur: ${error.response.status} - ${error.response.data?.message || 'Erreur inconnue'}`);
        } else if (error.request) {
          // La requête a été envoyée mais pas de réponse
          setError('Impossible de contacter le serveur. Vérifiez que Spring Boot est démarré sur http://localhost:8080');
        } else {
          // Erreur lors de la configuration de la requête
          setError(`Erreur: ${error.message}`);
        }
        setLoading(false);
      });
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un Compte</h2>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Solde</label>
          <input 
            type="number" 
            name="solde" 
            value={compte.solde} 
            className="form-control" 
            onChange={handleChange}
            required
            step="0.01"
            placeholder="Ex: 1000"
          />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Date de Création</label>
          <input 
            type="date" 
            name="dateCreation" 
            value={compte.dateCreation} 
            className="form-control" 
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="mb-3">
          <label className="form-label">Type</label>
          <select 
            name="type" 
            value={compte.type} 
            className="form-select" 
            onChange={handleChange}
            required
          >
            <option value="">Sélectionnez un type</option>
            <option value="COURANT">Courant</option>
            <option value="EPARGNE">Épargne</option>
          </select>
        </div>
        
        <button 
          type="submit" 
          className="btn btn-primary" 
          disabled={loading}
        >
          {loading ? 'Ajout en cours...' : 'Ajouter'}
        </button>
      </form>
    </div>
  );
}

export default CompteForm;
