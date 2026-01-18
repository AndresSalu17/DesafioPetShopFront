import { useEffect, useState } from 'react';
import { createUser } from '../services/userService';

export default function UserForm({ user, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({ name: '', phone: '' });

  useEffect(() => {
    if (user) setFormData({ name: user.name, phone: user.phone });
  }, [user]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (user) {
      onSubmit({ ...user, ...formData });
    } else {
      createUser(formData).then(() => {
        setFormData({ name: '', phone: '' });
        if (onSubmit) onSubmit();
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Nome"
        value={formData.name}
        onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
        required
      />
      <input
        placeholder="Telefone"
        value={formData.phone}
        onChange={e => setFormData(prev => ({ ...prev, phone: e.target.value }))}
        required
      />
      <button type="submit">{user ? 'Atualizar' : 'Salvar'}</button>
      {onCancel && <button type="button" onClick={onCancel}>Cancelar</button>}
    </form>
  );
}
