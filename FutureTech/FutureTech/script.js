// ANIMAÇÃO SUAVE DOS LINKS DO MENU

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener('click', function(e){

        e.preventDefault();

        const destino =
        document.querySelector(
            this.getAttribute('href')
        );

        destino.scrollIntoView({
            behavior:'smooth'
        });

    });

});

// ANIMAÇÃO DOS CARDS AO APARECER

const cards =
document.querySelectorAll(
'.card, .box, .historia'
);

const observador =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
'mostrar'
);

}

});

},
{
threshold:0.2
}

);

cards.forEach(card=>{
observador.observe(card);
});


// CONTADOR ANIMADO

const numeros =
document.querySelectorAll(
'.numero h3'
);

const observadorNumero =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const elemento =
entry.target;

const texto =
elemento.innerText;

const valor =
parseInt(texto);

let contador = 0;

const velocidade =
valor / 50;

const atualizar = ()=>{

contador += velocidade;

if(contador < valor){

elemento.innerText =
Math.floor(contador) + "+";

requestAnimationFrame(
atualizar
);

}else{

if(texto.includes("%")){

elemento.innerText =
valor + "%";

}else{

elemento.innerText =
valor + "+";

}

}

};

atualizar();

observadorNumero.unobserve(
elemento
);

}

});

},
{
threshold:0.5
}

);

numeros.forEach(numero=>{

observadorNumero.observe(
numero
);

});


// BOTÃO VOLTAR AO TOPO

const botaoTopo =
document.createElement('button');

botaoTopo.innerHTML =
"↑";

botaoTopo.id =
"topo";

document.body.appendChild(
botaoTopo
);

window.addEventListener(
"scroll",
()=>{

if(window.scrollY > 400){

botaoTopo.style.display =
"block";

}else{

botaoTopo.style.display =
"none";

}

}
);

botaoTopo.addEventListener(
"click",
()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}
);


// FORMULÁRIO

const formulario =
document.querySelector("form");

formulario.addEventListener(
"submit",
function(event){

event.preventDefault();

alert(
"Mensagem enviada com sucesso! 🚀"
);

formulario.reset();

});