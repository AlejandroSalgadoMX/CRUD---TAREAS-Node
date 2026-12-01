/*
Importar todas las librerias para nuestro proyecto
*/

import express from "express";
import cors from "cors";

import TareasRouter from "../service/TareasService.js";


/*
Crear la instancia de express
*/
const app = express();



/*
Configurar cors para permitir peticiones desde el frontend
*/
app.use(cors());



/*
Configurar express para que pueda recibir datos en formato json
 */
app.use(express.json());




/*

*/
app.get("/", (request, response)=>{
    response.send("Hello world from my server")
});


app.use("/tareas", TareasRouter)

export default app;
