// Seleccionamos elementos

const formulario = document.getElementById("miFormulario");

const mensaje = document.getElementById("mensaje");

const duiInput = document.getElementById("dui");


// FORMATEO AUTOMÁTICO DEL DUI

duiInput.addEventListener("input", function(){

    let valor = duiInput.value.replace("-", "");

    if(valor.length > 8){

        valor = valor.slice(0,8) + "-" + valor.slice(8,9);
    }

    duiInput.value = valor;

});


// VALIDACIÓN DEL FORMULARIO

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    const nombre = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const dui = document.getElementById("dui").value;


    // VALIDAR NOMBRE

    if(nombre.length < 3){

        mensaje.innerHTML = "El nombre es demasiado corto";

        mensaje.style.color = "red";

        return;
    }


    // VALIDAR DUI

    const duiRegex = /^[0-9]{8}-[0-9]{1}$/;

    if(!duiRegex.test(dui)){

        mensaje.innerHTML = "Formato de DUI inválido";

        mensaje.style.color = "red";

        return;
    }


    // VALIDACIÓN EXITOSA

    mensaje.innerHTML = "Formulario enviado correctamente";

    mensaje.style.color = "green";

});