import { useState } from 'react'
import './App.css'
import PetList from './components/PetList.jsx'
import UserForm from './components/UserForm.jsx'
import UserList from './components/UserList.jsx'

export default function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserForm, setShowUserForm] = useState(false);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Usuários</h2>

      {/* Lista de usuários */}
      <UserList onSelectUser={setSelectedUser} />

      {/* Botão para mostrar formulário */}
      <button onClick={() => setShowUserForm(prev => !prev)} style={{ marginTop: '10px' }}>
        {showUserForm ? 'Cancelar' : 'Cadastrar novo usuário'}
      </button>

      {/* Formulário só aparece se clicou em cadastrar */}
      {showUserForm && <UserForm onUserCreated={() => setShowUserForm(false)} />}

      {/* Só mostra PetList se selecionou um usuário */}
      {selectedUser && <PetList user={selectedUser} />}
    </div>
  );
}
