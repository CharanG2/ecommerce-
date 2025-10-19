const bcrypt = require('bcryptjs');

// Mock user data for testing when database is not available
const mockUsers = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@shopeasy.com',
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'admin'
  },
  {
    id: 2,
    name: 'Test Customer',
    email: 'charan@gmail.com', 
    password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
    role: 'customer'
  }
];

const UserMock = {
  create: async (userData) => {
    console.log('👤 [MOCK] Creating user:', userData.email);
    
    const newUser = {
      id: mockUsers.length + 1,
      name: userData.name,
      email: userData.email,
      password: await bcrypt.hash(userData.password, 10),
      role: 'customer'
    };
    
    mockUsers.push(newUser);
    return newUser;
  },

  findByEmail: async (email) => {
    console.log('🔍 [MOCK] Searching for user with email:', email);
    return mockUsers.find(user => user.email === email);
  },

  findById: async (id) => {
    console.log('🔍 [MOCK] Searching for user with id:', id);
    const user = mockUsers.find(user => user.id === id);
    if (user) {
      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    }
    return null;
  }
};

module.exports = UserMock;