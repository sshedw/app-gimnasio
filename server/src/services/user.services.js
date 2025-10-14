import User from '../models/User.js';

//Clase servicio de usuario
class UserService {

    //Metodo para obtener los datos del usuario independientemente.
    async getProfile(userId) {
        //Buscar al usuario por su ID
        const user = await User.findById(userId,{
            password:0
        });
        //Validar que el usuario exista
        if(!user) throw new Error('Usuario no encontrado.');
        return user;
    }

    //Metodo para actualizar el perfil por usuario
    async updateProfile(userId, data) {
        const allowedFields = ['name', 'email', 'height','weight', 'age', 'gender']
        const filteredData = {};
        //evitar actualizar campos no permitidos
        for(const key of allowedFields) {
            if(data[key] !== undefined) filteredData=data[key];
        }

        const updateUser = await User.findByIdAndUpdate(
            userId,
            {$set: filteredData},
            {
                new: true,
                runValidators: true,
                projection: {
                    password: 0
                }
            });

            if(!updateUser) throw new Error('Usuario no encontrado');
            return updateUser;
    }

    async deleteUser(userId) {
        const user = await User.findOneAndDelete(userId);
        if(!user) throw new Error('Usuario no encontrado.');
        return true;
    }

}

export default new UserService();