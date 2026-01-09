// In-memory storage (Replace with database in production)
let users = [];
let userIdCounter = 1;

class AuthRepository {
  async createUser(userData) {
    const newUser = {
      id: userIdCounter++,
      email: userData.email,
      password: userData.password,
      username: userData.username,
      createdAt: new Date().toISOString(),
      resetToken: null,
      resetTokenExpiry: null,
    };

    users.push(newUser);
    console.log(`New User Created: ${newUser.email}`);

    return {
      id: newUser.id,
      email: newUser.email,
      username: newUser.username,
    };
  }

  async findByEmail(email) {
    return users.find(user => user.email === email);
  }

  async findById(userId) {
    return users.find(user => user.id === parseInt(userId));
  }

  async findByResetToken(token) {
    return users.find(user => user.resetToken === token);
  }

  async saveResetToken(userId, token, expiry) {
    const user = users.find(u => u.id === userId);
    if (user) {
      user.resetToken = token;
      user.resetTokenExpiry = expiry;
    }
  }

  async clearResetToken(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
      user.resetToken = null;
      user.resetTokenExpiry = null;
    }
  }

  async updatePassword(userId, hashedPassword) {
    const user = users.find(u => u.id === userId);
    if (user) {
      user.password = hashedPassword;
    }
  }

  getAllUsers() {
    return users;
  }
}

const authRepository = new AuthRepository();

module.exports = authRepository;

