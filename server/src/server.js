import { connectDB } from './config/db.js';

import app from './app.js';

connectDB();

app.listen(app.get('port'), ()  => {
    console.log("Servidor iniciado correctamente en el puerto:",app.get('port'));
});