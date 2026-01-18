import { useEffect, useState } from 'react';
import { deletePet, getPetsByUser, updatePet } from '../services/petService';
import PetForm from './PetForm';

export default function PetList({ user }) {
  const [pets, setPets] = useState([]);
  const [showPetForm, setShowPetForm] = useState(false);
  const [editingPet, setEditingPet] = useState(null);

  const loadPets = () => {
    getPetsByUser(user.id)
      .then(setPets)
      .catch(console.error);
  };

  useEffect(() => { loadPets(); }, [user]);

  const handleDelete = (id) => {
    if (!confirm('Deseja realmente excluir este pet?')) return;
    deletePet(id).then(() => loadPets());
  };

  const handleEdit = (pet) => {
    setEditingPet(pet);
    setShowPetForm(false);
  };

  const handleUpdate = (updatedPet) => {
    updatePet(updatedPet.id, updatedPet)
      .then(() => {
        setEditingPet(null);
        loadPets();
      })
      .catch(console.error);
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Pets de {user.name}</h3>

      <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Raça</th>
            <th>Idade</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {pets.map(pet => (
            <tr key={pet.id}>
              <td>{pet.name || '(sem nome)'}</td>
              <td>{pet.type || '(sem tipo)'}</td>
              <td>{pet.breed || '(sem raça)'}</td>
              <td>{pet.age}</td>
              <td>
                <button onClick={() => handleEdit(pet)}>Editar</button>
                <button onClick={() => handleDelete(pet.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Botão para cadastrar novo pet */}
      {!editingPet && (
        <button onClick={() => setShowPetForm(prev => !prev)} style={{ marginTop: '10px' }}>
          {showPetForm ? 'Cancelar' : 'Cadastrar novo pet'}
        </button>
      )}

      {/* Formulário de criação */}
      {showPetForm && !editingPet && (
        <PetForm
          user={user}
          onPetCreated={pet => {
            setPets(prev => [...prev, pet]);
            setShowPetForm(false);
          }}
        />
      )}

      {/* Formulário de edição */}
      {editingPet && (
        <div style={{ marginTop: '10px' }}>
          <h4>Editando pet</h4>
          <PetForm
            user={user}
            pet={editingPet}
            onSubmit={handleUpdate}
            onCancel={() => setEditingPet(null)}
          />
        </div>
      )}
    </div>
  );
}
