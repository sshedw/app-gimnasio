import userServices from "../services/user.services.js";

class UserController {
    async getProfile(req, res){
        try {
            const user = await userServices.getProfile(req.user.id);
            res.status(200).json({
                user
            })
            console.log(user)
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }

    async updateProfile(req, res) {
        try {
            const updateUser = await userServices.updateProfile(req.params.id, req.body);
            res.status(200).json({
                message: 'Perfil actualizado correctamente.'
            })
        } catch (error) {
            res.status(400).json({
                message: error.message
            })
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