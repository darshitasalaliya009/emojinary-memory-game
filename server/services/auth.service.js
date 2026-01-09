const AuthRepository = require('../repositories/auth.repository');
const crypto = require('crypto');

class AuthService {
  async signUp(userData) {
    try {
      // Check if user already exists
      const existingUser = await AuthRepository.findByEmail(userData.email);
      if (existingUser) {
        throw new Error('User with this email already exists');
      }

      // Hash password (in production, use bcrypt)
      const hashedPassword = this.hashPassword(userData.password);

      // Create user
      const user = await AuthRepository.createUser({
        email: userData.email,
        password: hashedPassword,
        username: userData.username,
      });

      return user;
    } catch (error) {
      throw new Error(`Failed to sign up: ${error.message}`);
    }
  }

  async signIn(email, password) {
    try {
      const user = await AuthRepository.findByEmail(email);
      
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Verify password (in production, use bcrypt.compare)
      const hashedPassword = this.hashPassword(password);
      if (user.password !== hashedPassword) {
        throw new Error('Invalid email or password');
      }

      return {
        id: user.id,
        email: user.email,
        username: user.username,
      };
    } catch (error) {
      throw new Error(`Failed to sign in: ${error.message}`);
    }
  }

  async forgotPassword(email) {
    try {
      const user = await AuthRepository.findByEmail(email);
      
      if (!user) {
        throw new Error('User not found');
      }

      // Generate reset token
      const resetToken = crypto.randomBytes(32).toString('hex');
      const resetTokenExpiry = new Date(Date.now() + 3600000); // 1 hour

      // Save reset token
      await AuthRepository.saveResetToken(user.id, resetToken, resetTokenExpiry);

      return resetToken;
    } catch (error) {
      throw new Error(`Failed to process forgot password: ${error.message}`);
    }
  }

  async resetPassword(token, newPassword) {
    try {
      const user = await AuthRepository.findByResetToken(token);
      
      if (!user) {
        throw new Error('Invalid or expired reset token');
      }

      if (user.resetTokenExpiry < new Date()) {
        throw new Error('Reset token has expired');
      }

      // Hash new password
      const hashedPassword = this.hashPassword(newPassword);

      // Update password and clear reset token
      await AuthRepository.updatePassword(user.id, hashedPassword);
      await AuthRepository.clearResetToken(user.id);

      return true;
    } catch (error) {
      throw new Error(`Failed to reset password: ${error.message}`);
    }
  }

  async getUser(userId) {
    try {
      const user = await AuthRepository.findById(userId);
      
      if (!user) {
        return null;
      }

      return {
        id: user.id,
        email: user.email,
        username: user.username,
      };
    } catch (error) {
      throw new Error(`Failed to get user: ${error.message}`);
    }
  }

  // Simple password hashing (in production, use bcrypt)
  hashPassword(password) {
    return crypto.createHash('sha256').update(password).digest('hex');
  }
}

module.exports = new AuthService();

