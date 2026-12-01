async function main(){
    const response = await fetch("http://localhost:3000/tareas/1 ", {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo: undefined,
            completada: undefined
        })
    })
    const data = await response.json();
    console.log(data);
}      

main();