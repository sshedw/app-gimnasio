import userServices from "../services/user.services.js";
import bcrypt from 'bcryptjs'

class UserController {
    async getProfile(req, res){
        try {
            const user = await userServices.getProfile(req.user.id);
            res.status(200).json({
                user
            })
            
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }

    }

    async updateProfile(req, res) {
        try {
            const updateUser = await userServices.updateProfile(req.user.id, req.body);
            res.status(200).json({
                message: 'Perfil actualizado correctamente.'
            })
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
            
        }
    }


    async updatePassword(req, res) {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Debes completar todos los campos." });
    }

    const result = await userServices.updatePassword(
      req.user.id,
      currentPassword,
      newPassword
    );

    res.status(200).json(result);
  } catch (error) {
    console.error("❌ Error en updatePassword:", error.message);
    res.status(400).json({ message: error.message });
  }
}

    async deleteAccount(req, res) {
        try {
            await userServices.deleteUser(req.params.id);
            res.clearCookie('token');
            res.status(200).json({
                message: 'Cuenta eliminada correctamente.'
            })
        } catch (error) {
            res.status(400).json({ 
                message: error.message
        })
        }
    }
}

export default new UserController;