const contenedor = document.querySelector('.contenedor');


function generarContenedor1() {

    const contenedor1 = document.createElement('div');
    const contenedorA = document.createElement('div');
    const contenedorH = document.createElement('div');
    const contenedorI = document.createElement('div');
    contenedorA.innerHTML = "<h4>AD/AQ</h4>"
    contenedorI.innerHTML = "<h4>Ingestibles</h4>"
    contenedorH.innerHTML = "<h4>HardGoods</h4>"
    contenedor1.classList.add('contenedor1');
    contenedorA.classList.add('contenedorA');
    contenedorI.classList.add('contenedorI');
    contenedorH.classList.add('contenedorH');
    contenedor1.appendChild(contenedorA);
    contenedor1.appendChild(contenedorI);
    contenedor1.appendChild(contenedorH);
    contenedor.appendChild(contenedor1);


    contenedorA.addEventListener('click', 
    
    function (){
        
        generarContenedor2A();
        this.parentNode.remove();
        

    });

    contenedorI.addEventListener('click', 
    
    function (){
        
        generarContenedor2AB();
        this.parentNode.remove();
        

    });

    contenedorH.addEventListener('click', 
    
    function (){
        
        generarContenedor2AC();
        this.parentNode.remove();
        

    });

}



generarContenedor1();


