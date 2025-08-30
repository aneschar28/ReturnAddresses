// para airdoctor y aquatru

function generarContenedor2A() {

    const contenedor2A = document.createElement('div');
    const contenedorcheck = document.createElement('div');
    const contenesorchecksi = document.createElement('div');
    const contenesorcheckno = document.createElement('div');
    const contenesorcheckback = document.createElement('div');
    contenedorcheck.innerHTML = "<h4>Check?</h4>"
    contenesorchecksi.innerHTML = "<h4>yes</h4>"
    contenesorcheckno.innerHTML = "<h4>no</h4>"
    contenesorcheckback.innerHTML = "<h4>back</h4>"
    contenedor2A.classList.add('contenedor1');
    contenedorcheck.classList.add('contenedorA');
    contenesorchecksi.classList.add('contenedorH');
    contenesorcheckno.classList.add('contenedorI');
    contenesorcheckback.classList.add('contenedorI');
    contenedor2A.appendChild(contenedorcheck);   
    contenedor2A.appendChild(contenesorchecksi);
    contenedor2A.appendChild(contenesorcheckno);
    contenedor2A.appendChild(contenesorcheckback);
    contenedor.appendChild(contenedor2A); 

    contenesorcheckno.addEventListener('click', 
    
    function (){
        
        generarContenedor3A();
        this.parentNode.remove();
        

    });

    contenesorchecksi.addEventListener('click', 
    
    function (){
        
        generarContenedor2B();
        this.parentNode.remove();
        

    });

    contenesorcheckback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor1();
        this.parentNode.remove();

    });
    
    

}

function generarContenedor2B() {

    const generarContenedor2B = document.createElement('div');
    const contenedorvannuys = document.createElement('div');
    const contenedorvannuysback = document.createElement('div');

    contenedorvannuys.innerHTML = "<h4>PO BOX 9169, Van Nuys, CA 91409</h4>"
    contenedorvannuysback.innerHTML = "<h4>back</h4>"

    generarContenedor2B.classList.add('contenedor1');
    contenedorvannuys.classList.add('contenedorA');
    contenedorvannuysback.classList.add('contenedorH');
   
    generarContenedor2B.appendChild(contenedorvannuys);
    generarContenedor2B.appendChild(contenedorvannuysback);
    contenedor.appendChild(generarContenedor2B);

    contenedorvannuysback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor2A();
        this.parentNode.remove();

    });

}

function generarContenedor3A() {

    const contenedor3A = document.createElement('div');
    const contenedorSIDSSID = document.createElement('div');
    const contenedorSID = document.createElement('div');
    const contenesorSSID = document.createElement('div');
    const contenesorSIDno = document.createElement('div');
    const contenesorSIDback = document.createElement('div');

    contenedorSIDSSID.innerHTML = "<h4>SID or S-SID?</h4>"
    contenedorSID.innerHTML = "<h4>SID</h4>"
    contenesorSSID.innerHTML = "<h4>S-SID</h4>"
    contenesorSIDno.innerHTML = "<h4>no</h4>"
    contenesorSIDback.innerHTML = "<h4>back</h4>"

    contenedor3A.classList.add('contenedor1');
    contenedorSIDSSID.classList.add('contenedorA');
    contenedorSID.classList.add('contenedorA');
    contenesorSSID.classList.add('contenedorH');
    contenesorSIDno.classList.add('contenedorI');
    contenesorSIDback.classList.add('contenedorI');

    contenedor3A.appendChild(contenedorSIDSSID); 
    contenedor3A.appendChild(contenedorSID);   
    contenedor3A.appendChild(contenesorSSID);
    contenedor3A.appendChild(contenesorSIDno);
    contenedor3A.appendChild(contenesorSIDback);
    contenedor.appendChild(contenedor3A); 

    contenesorSIDno.addEventListener('click', 
    
    function (){
        
        generarContenedor4A();
        this.parentNode.remove();
        

    });

    contenesorSSID.addEventListener('click', 
    
    function (){
        
        generarContenedorSSID();
        this.parentNode.remove();
        

    });

    contenedorSID.addEventListener('click', 
    
    function (){
        
        generarContenedorSSID();
        this.parentNode.remove();
        

    });

    contenesorSIDback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor2A();
        this.parentNode.remove();

    });

}



function generarContenedorSSID() {

    const generarContenedorSSID = document.createElement('div');
    const contenedorSO = document.createElement('div');
    const contenedorSSIDyesback = document.createElement('div');

    contenedorSO.innerHTML = "<h4>14724 Ventura Blvd, Sherman Oaks, CA 91403</h4>"
    contenedorSSIDyesback.innerHTML = "<h4>back</h4>"

    generarContenedorSSID.classList.add('contenedor1');
    contenedorSO.classList.add('contenedorA');
    contenedorSSIDyesback.classList.add('contenedorH');
   
    generarContenedorSSID.appendChild(contenedorSO);
    generarContenedorSSID.appendChild(contenedorSSIDyesback);
    contenedor.appendChild(generarContenedorSSID);

    contenedorSSIDyesback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor3A();
        this.parentNode.remove();

    });


}

function generarContenedorSID() {

    const generarContenedorSID = document.createElement('div');
    const contenedorSO = document.createElement('div');
    const contenedorSIDyesback = document.createElement('div');

    contenedorSO.innerHTML = "<h4>14724 Ventura Blvd, Sherman Oaks, CA 91403</h4>"
    contenedorSIDyesback.innerHTML = "<h4>back</h4>"

    generarContenedorSID.classList.add('contenedor1');
    contenedorSO.classList.add('contenedorA');
    contenedorSIDyesback.classList.add('contenedorH');
   
    generarContenedorSID.appendChild(contenedorSO);
    generarContenedorSID.appendChild(contenedorSIDyesback);
    contenedor.appendChild(generarContenedorSID);

    contenedorSIDyesback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor3A();
        this.parentNode.remove();

    });


}

function generarContenedor4A() {

    const contenedor4A = document.createElement('div');
    const contenedorshipping = document.createElement('div');
    const contenedorshippingme8 = document.createElement('div');
    const contenedorshippingma8 = document.createElement('div');
    const contenedorshippingcanada = document.createElement('div');
    const contenedorshippingback = document.createElement('div');

    contenedorshipping.innerHTML = "<h4>Zip Code</h4>"
    contenedorshippingme8.innerHTML = "<h4><8</h4>"
    contenedorshippingma8.innerHTML = "<h4>>=8</h4>"
    contenedorshippingcanada.innerHTML = "<h4>Canada</h4>"
    contenedorshippingback.innerHTML = "<h4>back</h4>"

    contenedor4A.classList.add('contenedor1');
    contenedorshipping.classList.add('contenedorA');
    contenedorshippingme8.classList.add('contenedorH');
    contenedorshippingma8.classList.add('contenedorI');
    contenedorshippingcanada.classList.add('contenedorI');
    contenedorshippingback.classList.add('contenedorI');

    contenedor4A.appendChild(contenedorshipping);   
    contenedor4A.appendChild(contenedorshippingme8);
    contenedor4A.appendChild(contenedorshippingma8);
    contenedor4A.appendChild(contenedorshippingcanada);
    contenedor4A.appendChild(contenedorshippingback);
    contenedor.appendChild(contenedor4A); 

    contenedorshippingme8.addEventListener('click', 
    
    function (){
        
        generarContenedor5Achicago();
        this.parentNode.remove();
        

    });

    contenedorshippingma8.addEventListener('click', 
    
    function (){
        
        generarContenedor5Acorona();
        this.parentNode.remove();
        

    });

    contenedorshippingcanada.addEventListener('click', 
    
    function (){
        
        generarContenedor5Acanada();
        this.parentNode.remove();
        

    });

    contenedorshippingback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor3A();
        this.parentNode.remove();

    });


}

function generarContenedor5Acorona() {

    const generarContenedor5Acorona = document.createElement('div');
    const contenedorcorona = document.createElement('div');
    const contenedorcoronaback = document.createElement('div');

    contenedorcorona.innerHTML = "<h4>1351 Railroad St, Suite 102, Corona, CA 92882</h4>"
    contenedorcoronaback.innerHTML = "<h4>back</h4>"

    generarContenedor5Acorona.classList.add('contenedor1');
    contenedorcorona.classList.add('contenedorA');
    contenedorcoronaback.classList.add('contenedorH');
   
    generarContenedor5Acorona.appendChild(contenedorcorona);
    generarContenedor5Acorona.appendChild(contenedorcoronaback);
    contenedor.appendChild(generarContenedor5Acorona);

    contenedorcoronaback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor4A();
        this.parentNode.remove();

    });


}

function generarContenedor5Achicago() {

    const generarContenedor5Achicago = document.createElement('div');
    const contenedorchicago = document.createElement('div');
    const contenedorchicagoback = document.createElement('div');

    contenedorchicago.innerHTML = "<h4>333 Gibraltar Dr, Bolingbrook, IL 60440</h4>"
    contenedorchicagoback.innerHTML = "<h4>back</h4>"

    generarContenedor5Achicago.classList.add('contenedor1');
    contenedorchicago.classList.add('contenedorA');
    contenedorchicagoback.classList.add('contenedorH');
   
    generarContenedor5Achicago.appendChild(contenedorchicago);
    generarContenedor5Achicago.appendChild(contenedorchicagoback);
    contenedor.appendChild(generarContenedor5Achicago);

    contenedorchicagoback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor4A();
        this.parentNode.remove();

    });


}

function generarContenedor5Acanada() {

    const generarContenedor5Acanada = document.createElement('div');
    const contenedorcanada = document.createElement('div');
    const contenedorcanadaback = document.createElement('div');

    contenedorcanada.innerHTML = "<h4>4240 Harvester Rd, Unit 2, Burlington, ON L7L 0E8</h4>"
    contenedorcanadaback.innerHTML = "<h4>back</h4>"

    generarContenedor5Acanada.classList.add('contenedor1');
    contenedorcanada.classList.add('contenedorA');
    contenedorcanadaback.classList.add('contenedorH');
   
    generarContenedor5Acanada.appendChild(contenedorcanada);
    generarContenedor5Acanada.appendChild(contenedorcanadaback);
    contenedor.appendChild(generarContenedor5Acanada);

    contenedorcanadaback.addEventListener('click', 
    
    function (){
        
        event.stopPropagation();
        generarContenedor4A();
        this.parentNode.remove();

    });


}