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

    async updateProfile(userId, data) {
  const allowedFields = ['name', 'email', 'height', 'weight', 'age', 'gender'];
  const filteredData = {};

  // ✅ solo agregamos campos válidos
  for (const key of allowedFields) {
    if (data[key] !== undefined) {
      filteredData[key] = data[key];
    }
  }

  // ✅ encuentra el usuario y actualiza sus datos
  const user = await User.findById(userId).select('-password');
  if (!user) throw new Error('Usuario no encontrado');

  Object.assign(user, filteredData); // 🔥 sin reasignar const, sin bugs
  await user.save();

  return user;
}


    async deleteUser(userId) {
        const user = await User.findOneAndDelete(userId);
        if(!user) throw new Error('Usuario no encontrado.');
        return true;
    }

}

export default new UserService();