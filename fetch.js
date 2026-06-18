const getUsuarios = async () => {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/users");
    const usuarios = await respuesta.json();0
    const pendientes = usuarios.filter(usuario => usuario.id <= 5 );
    const nombres = pendientes.map(usuario => usuario.name);
    console.log(nombres);
}
getUsuarios();