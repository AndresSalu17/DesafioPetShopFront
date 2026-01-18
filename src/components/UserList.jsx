import { useEffect, useState } from 'react';
import { deleteUser, getUsers, updateUser } from '../services/userService';
import UserForm from './UserForm';

export default function UserList({ onSelectUser }) {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);

  const loadUsers = () =>
    getUsers()
      .then(setUsers)
      .catch(err => console.error(err));

  useEffect(() => {
    getUsers()
      .then(data => {
        const sorted = data.sort((a, b) => a.name.localeCompare(b.name));
        setUsers(sorted);
      })
      .catch(err => console.error(err));
  }, []);

  const handleDelete = (id) => {
    if (!confirm('Deseja realmente excluir?')) return;
    deleteUser(id).then(() => loadUsers());
  };

  const handleEdit = (user) => {
    setEditingUser(user);
  };

  const handleUpdate = (updatedUser) => {
    updateUser(updatedUser.id, updatedUser)
      .then(() => {
        setEditingUser(null);
        loadUsers();
      });
  };

  return (
    <div>
      <table border="1" cellPadding="5" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Telefone</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              <td>{user.name}</td>
              <td>{user.phone}</td>
              <td>
                <button onClick={() => onSelectUser(user)}>Pets</button>
                <button onClick={() => handleEdit(user)}>Editar</button>
                <button onClick={() => handleDelete(user.id)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editingUser && (
        <div style={{ marginTop: '10px' }}>
          <h4>Editar usuário</h4>
          <UserForm
              user={editingUser}
              onSubmit={handleUpdate}
              onCancel={() => setEditingUser(null)}
          />
        </div>
      )}
    </div>
  );
}
