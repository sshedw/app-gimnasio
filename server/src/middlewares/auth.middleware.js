import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import User from '../models/User.js';
dotenv.config();

export const verifyAuth = async (req, res, next) => {
    try {
        // 1️⃣ Intentar obtener token desde cookie o header
        const token = req.cookies.token || req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({
                message: 'Token no encontrado. Acceso denegado.'
            });
        }

        // 2️⃣ Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3️⃣ Buscar usuario
        req.user = await User.findById(decoded.id).select('-password');
        if (!req.user) {
            return res.status(401).json({ message: 'Usuario no encontrado.' });
        }

        next();
    } catch (error) {
        console.error('Error verifyAuth:', error.message);
        return res.status(401).json({
            message: 'Token no válido o expirado.'
        });
    }
};
