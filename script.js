document.addEventListener("DOMContentLoaded", function(){
    const parrafo = document.getElementById("texto");
    const boton = document.getElementById("cambiar-texto");

    boton.addEventListener("click", function(){
        parrafo.textContent= "Texto cambiado con JAVASCRIPT";
    });
});
document.addEventListener("DOMContentLoaded", function(){
    const input = document.getElementById("textoElemento");
    const boton = document.getElementById("Agregar");
    const lista = document.getElementById("lista");

    boton.addEventListener("click", agregarElemento);

    function agregarElemento(){
        const texto = input.value.trim();
        if (texto !== ""){
            const nuevo = document.createElement("li");
            nuevo.textContent = texto;
            lista.appendChild(nuevo);

            input.value= "";
            input.focus();
        }
    }

});
document.addEventListener("DOMContentLoaded", function(){
    const parrafo = document.getElementById("parrafo");
    const boton = document.getElementById("boton");

    const colores = ['red', 'blue', 'yellow', 'green'];
    let i=0;

    boton.addEventListener("click", function(){
        parrafo.style.color=colores[i];
        i= (i+1)%colores.length;

    });

});
document.addEventListener("DOMContentLoaded",function(){
    const boton=document.getElementById("boton");
    const bloque = document.getElementById("bloque");

    boton.addEventListener("click", function(){
        if(bloque.style.display === "none"){
            bloque.style.display = "block";
        }else{
            bloque.style.display="none"
        }
    });
});

document.addEventListener("DOMContentLoaded",function(){
    const boton = document.getElementById("click");
    const contador = document.getElementById("contador");
    let conteo = 0;
    boton.addEventListener("click",function(){
        conteo++;
        contador.textContent=conteo;

    });
});
document.addEventListener("DOMContentLoaded",function(){
    const formulario = document.getElementById("Formulario");
    const nombre = document.getElementById("nombre");
    const mensaje = document.getElementById("mensaje");

    formulario.addEventListener("submit", function(event){
        event.preventDefault();

        const valor = nombre.value.trim();

        if(valor === ""){
            mensaje.textContent ="Error el campo esta vacio";
            mensaje.className="error";
        }else{
            mensaje.textContent="Formulario enviado correctamente";
            mensaje.className="exito";
            nombre.value= "";
        }
    });
});