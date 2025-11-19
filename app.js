let boton1 = document.getElementById("btn1");
let boton2 = document.getElementById("btn2");
let boton3 = document.getElementById("btn3");
let boton4 = document.getElementById("btn4");
let boton5 = document.getElementById("btn5");
let boton6 = document.getElementById("btn6");
let boton7 = document.getElementById("btn7");
let boton8 = document.getElementById("btn8");

let inputCantidad1 = document.getElementById("cantidadInput1");
let inputCantidad2 = document.getElementById("cantidadInput2");
let inputCantidad3 = document.getElementById("cantidadInput3");
let inputCantidad4 = document.getElementById("cantidadInput4");
let inputCantidad5 = document.getElementById("cantidadInput5");
let inputCantidad6 = document.getElementById("cantidadInput6");
let inputCantidad7 = document.getElementById("cantidadInput7");
let inputCantidad8 = document.getElementById("cantidadInput8");

let resultado1 = document.getElementById("espacio1");
let resultado2 = document.getElementById("espacio2");
let resultado3 = document.getElementById("espacio3");
let resultado4 = document.getElementById("espacio4");
let resultado5 = document.getElementById("espacio5");
let resultado6 = document.getElementById("espacio6");
let resultado7 = document.getElementById("espacio7");
let resultado8 = document.getElementById("espacio8");
let resultado9 = document.getElementById("espacio9");

const panfrances = 3000
const panintegral = 3000
const baguette = 1000
const medialunas = 1000
const facturas = 1000
const tortachocolate = 11000
const rosca = 6000
const pastafrola = 6000

 

boton1.addEventListener("click", function() {

 let cantidad1 = parseInt(inputCantidad1.value);
 if (cantidad1 >= 1) {

        let precioTotal1 = (panfrances * cantidad1);
        
        resultado1.innerText = cantidad1 + "  Kilos de Pan Francés: $ " + precioTotal1  ;
         
        
    } else {
 
       resultado1.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});



boton2.addEventListener("click", function() {

 let cantidad2 = parseInt(inputCantidad2.value);
 if (cantidad2 >= 1) {

        let precioTotal2 = (panintegral * cantidad2);
        
        resultado2.innerText = cantidad2 + " Kilos de Pan Integral: $ " + precioTotal2;
         
        
    } else {
 
       resultado2.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});




boton3.addEventListener("click", function() {

 let cantidad3 = parseInt(inputCantidad3.value);
 if (cantidad3 >= 1) {

        let precioTotal3 = (panintegral * cantidad3);
        
        resultado3.innerText = cantidad3 + " Baguettes $ " + precioTotal3;
         
        
    } else {
 
       resultado3.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});
 

boton4.addEventListener("click", function() {

 let cantidad4 = parseInt(inputCantidad4.value);
 if (cantidad4 >= 1) {

        let precioTotal4 = (panintegral * cantidad4);
        
        resultado4.innerText = cantidad3 + "  Medialunas $ " + precioTotal4;
         
        
    } else {
 
       resultado4.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});


boton5.addEventListener("click", function() {

 let cantidad5 = parseInt(inputCantidad5.value);
 if (cantidad5 >= 1) {

        let precioTotal5 = (panintegral * cantidad5);
        
        resultado5.innerText = cantidad5 + " Facturas $ " + precioTotal5;
         
        
    } else {
 
       resultado5.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});



boton6.addEventListener("click", function() {

 let cantidad6 = parseInt(inputCantidad6.value);
 if (cantidad3 >= 1) {

        let precioTotal6 = (panintegral * cantidad6);
        
        resultado6.innerText = cantidad6 + " Torta de chocolate $ " + precioTotal6;
         
        
    } else {
 
       resultado6.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});


boton7.addEventListener("click", function() {

 let cantidad7 = parseInt(inputCantidad7.value);
 if (cantidad7 >= 1) {

        let precioTotal7 = (panintegral * cantidad7);
        
        resultado7.innerText = cantidad3 + " Rosca de Reyes $ " + precioTotal7;
         
        
    } else {
 
       resultado7.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});


boton8.addEventListener("click", function() {

 let cantidad8 = parseInt(inputCantidad8.value);
 if (cantidad8 >= 1) {

        let precioTotal8 = (panintegral * cantidad8);
    
        resultado8.innerText = cantidad8 + "  Pastafrola $ " + precioTotal8;
         
        
    } else {
 
       resultado8.innerText = "La cantidad debe ser al menos 1 para comprar.";
    }

});




