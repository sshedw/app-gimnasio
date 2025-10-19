import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config(); 

//Clase general Servicio de Auth
class AuthService {

    //Constructor para acceder a configuracioones globales 
    constructor() {
        this.JWT_SECRET = process.env.JWT_SECRET
    }

    //Metodo para registar el usuario
    async register({name, email, password}) {

        //Validacion de campos obligatorios
        if(!name || !email || !password ) {
            throw new Error('Todos los campos son obligatorios.')
        }

        //Comprobar que el usuario existe mediante su email
        const userExist = await User.findOne({email});
        if(userExist) {
            throw new Error('Este email ya existe en otra cuenta.');
        }
        //Guardar el usuario y sus parametros con sus respetivos valores
        const user = await User.create({name, email, password});


        //Generar el token una vez se registra el usuario
        const token = this.generateToken(user._id);

        return {token};
    }

    //Metodo para ingresar al usuario
    async login({email, password}) {

        //Validacion de campos obligatorios
        if(!email || !password ) {
            throw new Error('Todos los campos son obligatorios.')
        }

        //Comprobar que el usuario existe
        const user = await User.findOne({email}).select('+password');
        if(!user) throw new Error('Usuario no encontrado.');
        
        //Comprobar que la contraseña es correcta 
        const isMatch = await user.comparePassword(password);
        if(!isMatch) throw new Error('Contraseña incorrecta.');

        //Genera el token una vez se ingresa correctamente
        const token = this.generateToken(user._id);

        return {token};

    }

    //Metodo para verificar el token
    verifyToken(token) {
        return jwt.verify(token, process.env.JWT_SECRET);
    }

    //Metodo para generar el token
    generateToken(id) {
        return jwt.sign({ id }, this.JWT_SECRET, { expiresIn: '30d' });
    }
}

export default new AuthService();