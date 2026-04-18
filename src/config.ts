// Configuración para desarrollo y Snack
// En Snack, usa datos mock ya que no puede acceder a APIs externas

export const API_URL = 'https://proyecto-backend-jsv7.onrender.com/api';

// Para desarrollo local (descomenta si tienes backend local):
// export const API_URL = 'http://localhost:3000/api';

// Para Snack (datos mock):
export const USE_MOCK_DATA = true; // Cambia a false para usar API real

// Datos mock para Snack
export const MOCK_DATA = {
  posts: [
    {
      id: 1,
      content: "¡Mi perro Max aprendió un truco nuevo! 🐕🎾 ¿Alguien más entrena a sus mascotas?",
      user: "María García",
      timestamp: "Hace 2 horas"
    },
    {
      id: 2,
      content: "Buscando compañeros para pasear perros los fines de semana. Mi golden retriever es muy amigable! 🐕‍🦺",
      user: "Carlos López",
      timestamp: "Hace 4 horas"
    },
    {
      id: 3,
      content: "Mi gata Luna acaba de tener gatitos. Son los más lindos del mundo! 😻💕",
      user: "Ana Martínez",
      timestamp: "Hace 6 horas"
    }
  ],
  users: [
    { id: 1, username: "maria_pets", bio: "Amante de los perros y gatos", status: "online" },
    { id: 2, username: "carlos_dogs", bio: "Entrenador de perros profesionales", status: "offline" },
    { id: 3, username: "ana_cats", bio: "Rescatista de gatos callejeros", status: "online" }
  ],
  messages: [
    { id: 1, content: "¡Hola a todos! 👋", sender: "Sistema", timestamp: "10:00" },
    { id: 2, content: "¿Alguien quiere compartir fotos de sus mascotas?", sender: "María García", timestamp: "10:05" },
    { id: 3, content: "¡Claro! Mi perro es adorable 🐕", sender: "Carlos López", timestamp: "10:07" }
  ]
};