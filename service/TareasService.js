import { request, response, Router } from "express";

const TareasRouter = Router();


const tareas=[

    {id: 1, titulo: "Tarea 1", completada:false},
    

]

/*
Generacion de IDs
Como no hay base de datos, se usa un contador que siempre aumenta.
Empieza en el ID mas alto que ya existe + 1 y nunca se reutiliza,
aunque se elimine una tarea, asi se evita duplicar IDs.
*/
let siguienteId = tareas.reduce((max, tarea) => Math.max(max, tarea.id), 0) + 1

/*
Funcion para validar que el ID de la ruta sea un numero entero positivo
Regresa el numero si es valido o null si no lo es
*/
function validarId(id){
    if(!/^\d+$/.test(id)){
        return null
    }
    const numero = parseInt(id)
    return numero > 0 ? numero : null
}


//Consultar todas las tareas
TareasRouter.get("/", (request, response)=>{

    response.status(200).json(tareas)

})


//Consultar una tarea por ID
TareasRouter.get("/:id", (request, response)=>{
    //Obtener id de la ruta
    const id = validarId(request.params.id)

    //Validaciones
    if(id === null){
        return response.status(400).json({error: "El ID debe ser un numero entero positivo"})
    }

    //Logica
    const tarea = tareas.find(tarea => tarea.id === id)
    if(!tarea){
        return response.status(404).json({error: "Tarea no encontrada"})
    }

    //Mandar Respuesta
    response.status(200).json(tarea)
})


//Registrar una tarea (solo recibe el titulo)
TareasRouter.post("/", (request, response)=>{
    //Obtener la informacion del body
    const body = request.body ?? {}
    const {titulo} = body

    //Validaciones
    //Solo se permite el titulo, no se aceptan otros campos (id, completada, etc.)
    const camposExtra = Object.keys(body).filter(campo => campo !== "titulo")
    if(camposExtra.length > 0){
        return response.status(400).json({error: `Solo se permite el campo titulo. Campos no permitidos: ${camposExtra.join(", ")}`})
    }

    if(titulo === undefined){
        return response.status(400).json({error: "El titulo es obligatorio"})
    }

    if(typeof titulo !== "string"){
        return response.status(400).json({error: "El titulo debe ser un texto"})
    }

    if(titulo.trim() === ""){
        return response.status(400).json({error: "El titulo no puede estar vacio"})
    }

    if(titulo.trim().length > 100){
        return response.status(400).json({error: "El titulo no puede tener mas de 100 caracteres"})
    }

    //Logica
    //completada siempre inicia en false
    const nuevaTarea = {
        id: siguienteId++,
        titulo: titulo.trim(),
        completada: false
    }

    tareas.push(nuevaTarea)

    //Mandar Respuesta
    response.status(201).json({message: "Tarea registrada correctamente", tarea: nuevaTarea})
})


//Actualizar una tarea
TareasRouter.patch("/:id",(request,response)=>{
    //Obtener id de la ruta
    const id = validarId(request.params.id)

    //Obtener la informacion del body
    const {titulo,completada} = request.body ?? {}

    //Validaciones
    if(id === null){
        return response.status(400).json({error: "El ID debe ser un numero entero positivo"})
    }

    if(titulo === undefined || typeof titulo !== "string" || titulo.trim() === ""){
        return response.status(400).json({error: "El titulo es obligatorio y debe ser un texto"})
    }

    if(titulo.trim().length > 100){
        return response.status(400).json({error: "El titulo no puede tener mas de 100 caracteres"})
    }

    if(completada === undefined){
        return response.status(400).json({error: "Completada es un dato obligatorio"})
    }

    if(typeof completada !== "boolean"){
        return response.status(400).json({error: "Completada debe ser true o false"})
    }

    //Logica
    //find es una funcion para buscar que cumpla con la condicion
    const tarea = tareas.find(tarea => tarea.id === id)
    if(!tarea){
        return response.status(404).json({error: "Tarea no encontrada"})
    }

    //Actualizar tarea
    tarea.titulo = titulo.trim()
    tarea.completada = completada

    //Mandar Respuesta
    response.status(200).json({message: "Tarea actualizada correctamente", tarea})
})


//Eliminar una tarea
TareasRouter.delete("/:id", (request, response)=>{
    //Obtener id de la ruta
    const id = validarId(request.params.id)

    //Validaciones
    if(id === null){
        return response.status(400).json({error: "El ID debe ser un numero entero positivo"})
    }

    //Logica
    //findIndex regresa la posicion de la tarea o -1 si no existe
    const indice = tareas.findIndex(tarea => tarea.id === id)
    if(indice === -1){
        return response.status(404).json({error: "Tarea no encontrada"})
    }

    //splice elimina la tarea del arreglo y la regresa
    const [tareaEliminada] = tareas.splice(indice, 1)

    //Mandar Respuesta
    response.status(200).json({message: "Tarea eliminada correctamente", tarea: tareaEliminada})
})


//Exportar Archivo
export default TareasRouter;
