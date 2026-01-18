import { useEffect, useState } from 'react';
import { createPet } from '../services/petService';

export default function PetForm({ user, pet, onPetCreated, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({ name: '', type: '', breed: '', age: 0 });

  useEffect(() => {
    if (pet) {
      setFormData({ name: pet.name, type: pet.type, breed: pet.breed, age: pet.age });
    }
  }, [pet]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pet && onSubmit) {
      // Edição
      onSubmit({ ...pet, ...formData });
    } else {
      // Criação
      createPet(user.id, formData)
        .then(newPet => {
          setFormData({ name: '', type: '', breed: '', age: 0 });
          if (onPetCreated) onPetCreated(newPet);
        })
        .catch(console.error);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: '10px' }}>
      <input
        placeholder="Nome"
        value={formData.name}
        onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
        required
      />
      <input
        placeholder="Tipo"
        value={formData.type}
        onChange={e => setFormData(prev => ({ ...prev, type: e.target.value }))}
        required
      />
      <input
        placeholder="Raça"
        value={formData.breed}
        onChange={e => setFormData(prev => ({ ...prev, breed: e.target.value }))}
        required
      />
      <input
        type="number"
        placeholder="Idade"
        value={formData.age}
        onChange={e => setFormData(prev => ({ ...prev, age: Number(e.target.value) }))}
        required
      />
      <button type="submit">{pet ? 'Atualizar' : 'Salvar'}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  );
}
