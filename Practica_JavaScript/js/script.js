function par(){
	var numero;
	alert("BIENVENIDO AL CALCULADOR DE NUMEROS PARES/IMPARES");	
	numero=prompt("introduce el numero: ");
	if(numero===null || numero.trim()===""|| isNaN(numero)) return alert("Entrada no valida");
	numero=Number(numero);
			if(numero%2==0) 
			{
				alert("el número es par");
			}else return alert("el número es impar");
}


function descompte(){
	var precio;
	var descuento;
	alert("BIENVENIDO AL CALCULADOR DE DESCUENTOS");	
	precio=prompt("introduce el precio: ");
	descuento=prompt("introduce el % descuento: ");
	if(precio===null || precio.trim()===""|| isNaN(precio)) return alert("precio no valida");
	if(descuento===null || descuento.trim()===""|| isNaN(descuento) || descuento<0 || descuento>100) return 	alert("Descuento no valida");
	var descuento_final=precio * descuento/100;
	var preu_final=precio-descuento_final;
	return alert("Preu final "+ preu_final);
}

function ordenacio(){
	alert("BIENVENIDO AL ORDENADOR DE PALABRAS");
	
	var palabras=[];
	palabras[0]=prompt("Introduce la primera palabra: ");

	palabras[1]=prompt("Introduce la segunda palabra ");

	palabras[2]=prompt("Introduce la tercera palabra ");

	return alert(palabras.sort());
}

function estació(){
	alert("BIENVENIDO AL CALCULADOR DE ESTACION");
	var estacion=prompt("Introduce el numero de mes");
	estacion=Number(estacion);
	if(estacion===null || estacion.trim()===""|| isNaN(estacion) || estacion<1 || estacion>12) 
		return alert("Estació no vàlid");
	if(estacion===1 || estacion===2 || estacion===12){
		alert("Hivern");
	}else if(estacion===3 || estacion===4 || estacion===5){
		alert("Primavera");
		}else if(estacion===6 || estacion===7 || estacion===8){
			alert("Estiu");
		}else if(estacion===9 || estacion===10 || estacion===11){
		alert("Tardor");
		}
}

function hora(){

	alert("BIENVENIDO AL SALUDADOR");

	var fecha=new Date();

	alert(fecha);

	if(fecha.getHours()<=9){
		console.log("Molt bon dia");
	}else if(fecha.getHours()>9 && fecha.getHours()<=15){
		  console.log("Bon dia");
		}else if(fecha.getHours()>15 && fecha.getHours()<=21){
			console.log("Bona tarda");
		}else  console.log("Bona nit");

}

function cambiaTitulo(){
	document.getElementById('subtitol').innerHTML = 'Pràctica JS – DOM';
}


function afageixElement() {
    var lista = document.getElementById("llista-dom-dinamica");

    var nuevoElemento = document.createElement("li");

    nuevoElemento.textContent = prompt("Introduce el texto de la fila:");

    if (nuevoElemento.textContent === null || nuevoElemento.textContent.trim() === "") {
        return;
    }

    lista.append(nuevoElemento);


}

function buidaLlista() {

    var lista = document.getElementById("llista-dom");

    lista.remove();

}

function novaFila() {

    var tabla = document.getElementById("taula-dades");

    var fila = tabla.insertRow();

    var celda1 = fila.insertCell(0);
    var celda2 = fila.insertCell(1);
    var celda3 = fila.insertCell(2);

    celda1.textContent = "Registre";
    celda2.textContent = Math.floor(Math.random() * 50) + 1;
    celda3.textContent = new Date().toLocaleDateString("es-ES");
}

function modoNit() {

   document.body.classList.toggle("nit");

}

function mostrar(contenido){

	console.log(contenido.textContent);
}


function validar(){
	
	var nom=document.forms['form-registro']["nomUsuari"].value;
	var correu = document.forms['form-registro']["emailUsuari"].value;
	var pass1=document.forms['form-registro']["pw1"].value;
	var pass2=document.forms['form-registro']["pw2"].value;
	var codPostal=document.forms['form-registro']["codiPostal"].value;
	var idioma=document.forms['form-registro']["idioma"].value;


	if(nom.length<5 || nom.includes(" ") || !/^[a-zA-Z0-9]+$/.test(nom) ){
	alert("Nombre no valido");
	return false;
	}
	

    	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correu)) {
        alert("Correo electrónico no válido");
        return false;
    	}

	if(pass1.length<8){
	alert("Contraseña no válida");
        return false;
	}

	if(pass2!=pass1){
	alert("Las constraeñas deben ser iguales");
        return false;
	}

	if(!/^[0-9]{5}$/.test(codPostal)){
	alert("Codigo postal debe contener 5 digitos");
        return false;
	}

	if(idioma===""){
	alert("La opción de idioma invalida");
        return false;
	}
return true;
}	
