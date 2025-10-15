import AuthService from "../services/auth.services.js";

class AuthController {

    //Metodo de registro
    async register(req, res) {
        try {

            //Define como variables los datos mandados desde el body de la peticion
            const {name, email, password} = req.body; 
            //Obtiene del servicio Auth el metodo registrar
            const {token} = await AuthService.register({name, email, password});

            //Setea la cokie del token jwt
            res.cookie('token', token, {
                httpOnly: true,
                secure: true,
                sameSite: 'strict',
                maxAge: 60 * 60 * 1000
            });

            res.status(201).json({
                message: 'Usuario registrado con exito.', 
                token
            })

        } catch(error) {
            res.status(400).json({message: error.message});
        }
    }

    //Metodo de ingreso
    async login(req, res) {
        try {
            const {email, password} = req.body;
            const {token} = await AuthService.login({email, password});

            //Setea la cokie del token jwt
            res.cookie('token', token, {
                httpOnly: true,
                secure: false,
                sameSite: 'strict',
                maxAge: 60 * 60 * 1000
            });

            res.status(200).json({
                message:'Usuario ingresado con exito.',
                token
            })

        } catch (error) {
            res.status(400).json({
                message: error.message
            })
        }
    }

    //Metodo para borrar la cookie y cerrar sesion
    async logout (req, res) {
        //Borra la cookie
        res.clearCookie('token');
        res.status(200).json({
            message: 'Sesion cerrada.'
        })
    }

}

export default new AuthController();