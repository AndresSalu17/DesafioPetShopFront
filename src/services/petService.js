const API_URL = 'http://localhost:8080/pets';

export const getPetsByUser = (userId) =>
  fetch(`${API_URL}/user/pets/${userId}`).then(res => res.json());

export const createPet = (userId, pet) =>
  fetch(`${API_URL}/user/${userId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet)
  }).then(res => res.json());

export const updatePet = (id, pet) =>
  fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet)
  }).then(res => res.json());

export const deletePet = (id) =>
  fetch(`${API_URL}/${id}`, { method: 'DELETE' }).then(res => res.ok);