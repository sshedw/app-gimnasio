import mongoose from "mongoose";    

export const connectDB = async (url) => {
    try {
        await mongoose.connect("mongodb://localhost:27017/app-gimnasio"); 
        console.log("Base de datos conectada correctamente.");
    } catch (error) {
        console.error("Error al conectar con la base de datos:", error);
        process.exit(1); 
    }

};