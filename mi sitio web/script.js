// ==========================================
// LIBRO DE AMOR ❤️
// ==========================================

const paginas = [

{
    titulo: "Hola mi Ximena hermosa ❤️",
    frase: "Bienvenida a nuestro libro.",
    foto: "img/portada.jpg",
    fondo: "img/corazones.jpg"
},

{
    titulo: "Nuestra primera salida 💕",
    frase: "<b>Desde que llegaste a mi vida, todo comenzó a sentirse diferente. Conocerte ha sido uno de los regalos más bonitos que me ha dado la vida, y cada momento que compartimos se ha convertido en un recuerdo que guardo con mucho cariño.</b>",
    foto: "img/foto1.jpg",
    fondo: "img/rosas.jpg"
},

{
    titulo: "🏖 Nuestro viaje soñado",
    frase: "<b>Nuestro viaje soñado aún nos espera, y no puedo imaginar un mejor lugar que una playa contigo, disfrutando cada atardecer de la mano. Sé que algún día ese sueño se hará realidad, y cuando llegue ese momento, será uno de los recuerdos más hermosos de nuestra historia. ❤️<b>",
    foto: "img/foto2.jpg",
    fondo: "img/atardecer.jpg"
},

{
    titulo: "Lo que mas admiro de ti ✨",
    frase: "<b>Me encanta la persona que eres. Admiro tu forma de ser, tu corazón, tu manera de enfrentar la vida y esa luz tan especial que llevas contigo. Eres alguien increíble y me siento muy afortunado de haberte conocido.<b>",
    foto: "img/foto3.jpg",
    fondo: "img/corazones.jpg"
},

{
    titulo: "Que lo nuestro no termine",
    frase: "<b>Quiero que sepas que no imagino mi vida compartiendo este camino con alguien más. Eres la persona que quiero elegir una y otra vez, porque tienes algo que nadie más tiene. Llegaste a mi vida y sacaste una versión de mí más feliz, más tranquila y capaz de amar.Tu eres  única, y mi corazón solo quiere seguir construyendo momentos contigo.<b>",
    foto: "img/foto4.jpg",
    fondo: "img/flores.jpg"
}

];

// ==========================================
// VARIABLES
// ==========================================

let actual = 0;

const titulo = document.getElementById("titulo");
const frase = document.getElementById("frase");
const foto = document.getElementById("foto");
const pagina = document.getElementById("pagina");

// ==========================================
// MOSTRAR PÁGINA
// ==========================================

function mostrar() {

    titulo.textContent = paginas[actual].titulo;
    frase.innerHTML = paginas[actual].frase;

    // Mostrar imagen
    if (paginas[actual].foto) {
        foto.style.display = "block";
        foto.src = paginas[actual].foto;
    } else {
        foto.style.display = "none";
    }

    // Cambiar fondo
    if (paginas[actual].fondo) {
        pagina.style.backgroundImage = `url('${paginas[actual].fondo}')`;
    } else {
        pagina.style.backgroundImage = "none";
    }

}

// ==========================================
// ANIMACIÓN
// ==========================================

function animar() {

    pagina.classList.remove("voltear");

    void pagina.offsetWidth;

    pagina.classList.add("voltear");

}

// ==========================================
// SIGUIENTE
// ==========================================

function siguiente() {

    if (actual < paginas.length - 1) {

        animar();

        setTimeout(() => {

            actual++;
            mostrar();

        }, 400);

    }

}

// ==========================================
// ANTERIOR
// ==========================================

function anterior() {

    if (actual > 0) {

        animar();

        setTimeout(() => {

            actual--;
            mostrar();

        }, 400);

    }

}

// ==========================================
// CARGAR PRIMERA PÁGINA
// ==========================================

mostrar();
// ==========================================
// MÚSICA ROMÁNTICA 🎵
// ==========================================

const musica = document.getElementById("musica");
const botonMusica = document.getElementById("botonMusica");


function controlMusica(){

    if(musica.paused){

        musica.play();

        botonMusica.innerHTML = "⏸ Pausar música";

    }else{

        musica.pause();

        botonMusica.innerHTML = "🎵 Reproducir música";

    }

}