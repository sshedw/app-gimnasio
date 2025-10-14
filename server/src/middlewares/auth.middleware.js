import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

export const verifyAuth = async (req, res, next) => {
    try {
        //Obtener token
        const token = req.cookies.token;

        if(!token) return res.status(401).json({
            message: 'Token no encontrado, mas intentos se archiva como peticion sospechosa.'
        });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');

        return next();

    } catch (error) {
        return res.status(401).json({
            message:'Token no valido o expirado.'
        })
    }
}