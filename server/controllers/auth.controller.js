const AuthService = require('../services/auth.service');

class AuthController {
  async signUp(req, res) {
    try {
      const { email, password, username } = req.body;

      if (!email || !password) {
        return res.status(400).json({ 
          error: "Email and password are required" 
        });
      }

      const user = await AuthService.signUp({
        email,
        password,
        username: username || email.split('@')[0],
      });

      res.status(201).json({ 
        message: "User created successfully", 
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
        }
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async signIn(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ 
          error: "Email and password are required" 
        });
      }

      const user = await AuthService.signIn(email, password);

      res.json({ 
        message: "Sign in successful", 
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
        }
      });
    } catch (error) {
      res.status(401).json({ error: error.message });
    }
  }

  async forgotPassword(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ 
          error: "Email is required" 
        });
      }

      const resetToken = await AuthService.forgotPassword(email);

      res.json({ 
        message: "Password reset link sent to email",
        resetToken: resetToken // In production, send via email
      });
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async resetPassword(req, res) {
    try {
      const { token, newPassword } = req.body;

      if (!token || !newPassword) {
        return res.status(400).json({ 
          error: "Token and new password are required" 
        });
      }

      await AuthService.resetPassword(token, newPassword);

      res.json({ 
        message: "Password reset successfully" 
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getUser(req, res) {
    try {
      const { userId } = req.params;
      const user = await AuthService.getUser(userId);

      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({ 
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new AuthController();

