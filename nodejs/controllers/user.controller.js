const userServices = require("../services/user.services"); //import from userservice because all methods are at userservicejs

const userController = {
  //it is a signup method
  signUp: async (req, res) => {
    try {
      const user = await userServices.INSERT(req.body);
      res.status(201).json({
        message: "User registered successfully",
        user,
      });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  //it is a signin method
  signIn: async (req, res) => {
    try {
      const { email, password } = req.body;
      const token = await userServices.LOGIN(email, password);
      res.status(200).json({ message: "Login successful", token });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  //it is signout method
  signOut: async (req, res) => {
    res.status(200).json({ message: "Logout successful" });
  },

  //it is change passowrd method
  changePassword: async (req, res) => {
    try {
      const { userId, oldPassword, newPassword } = req.body;
      await userServices.CHANGE_PASSWORD(userId, oldPassword, newPassword);
      res.status(200).json({ message: "Password updated successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  //it is a method to getting user
  getUser: async (req, res) => {
    try {
      const user = await userServices.VIEW_SINGLE(req.params.id);
      res.status(200).json(user);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  },

  // is it method to update an user
  updateUser: async (req, res) => {
    try {
      const updatedUser = await userServices.UPDATE(req.params.id, req.body);
      res
        .status(200)
        .json({ message: "User updated successfully", user: updatedUser });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  //it is a method to delete a user
  deleteUser: async (req, res) => {
    try {
      const userId = req.params.id;
      await userServices.DELETE(userId);
      res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
};

module.exports = userController;
