/*
===============================================================================
                  AQUÍ PERSONALIZAS LOS 24 DÍAS DEL CALENDARIO
===============================================================================

INSTRUCCIONES:
1. Cada bloque corresponde a un día.
2. Modifica únicamente los valores que están entre comillas.
3. Si un día no necesita foto o canción, deja photo o song como "".
4. Las fotografías se guardan dentro de assets/fotos/.
5. Los audios se guardan dentro de assets/audios/, si decides usar archivos MP3.
6. Para Spotify o YouTube, pega el enlace completo en song.
7. Guarda el archivo y actualiza la página para ver los cambios.

EJEMPLOS:
photo: "assets/fotos/dia-01.jpg",
song: "https://open.spotify.com/track/...",
songName: "Esta canción me recuerda a ti",

IMPORTANTE:
- No borres las comas que separan las propiedades.
- Cada día debe conservar sus llaves { }.
- Para escribir varias líneas en un mensaje, puedes usar \n.
===============================================================================
*/

const CARTAS = [
    // DÍA 01
    {
        type: "Cartita",
        title: "Para mi niña ♡",
        text: "El inicio de algo siempre da miedo pero siempre es lo que más recordaremos mientras más avancemos al final. Espero te guste tu sorpresa Mi Estrellita. ✨",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 02
    {
        type: "Cartita",
        title: "Un detallito para ti",
        text: "Desde los primeros momentos sabía que eres lo que me gustaría tener por el resto de mis días",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 03
    {
        type: "Cartita",
        title: "Para la mas hermosa ",
        text: "Espero y tengas un buen día hoy, te dejo esta canción que para mí es especial porque me recuerda mi manera de sentir por ti",
        photo: "",
        song: "assets/audios/Risk It All.mp4",
        songName: "Risk It All"
    },

    // DÍA 04
    {
        type: "Nota",
        title: "Estas en mi pensar",
        text: "A lo mejor hay días que no te veo pero siempre te llevo conmigo. 🥺",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 05
    {
        type: "Fotografía",
        title: "Un recuerdo bonito",
        text: "Un recuerdo que merece quedarse guardado un ratito más. A veces los momentos mas simples son los mejores.",
        photo: "assets/fotos/FotoMorelos.JPEG",
        song: "",
        songName: ""
    },

    // DÍA 06
    {
        type: "Recuerdo",
        title: "Para mi corazón",
        text: "Unos buenos días aquellos que recordaremos más adelante y más cuando fueron buenos momentos. Como aquellos primeros mensajes e indirectas",
        photo: "",
        song: "",
        song: "assets/audios/Te Amo.mp4",
        songName: "Te Amo"
    },

    // DÍA 07
    {
        type: "Nota",
        title: "Algo que tener en cuenta",
        text: "No todos los días son buenos pero me gustaría recordarte que aún así yo estaría en cada uno de ellos. ",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 08
    {
        type: "Cartita",
        title: "Una pequeña pausa",
        text: "Hoy no hay gran discurso, solo un deseo: que siempre encuentres algo bonito en las cosas pequeñas.",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 09
    {
        type: "Cartita",
        title: "Para sacarte una sonrisa",
        text: "Si llegaste hasta aquí, espero y sigas disfrutando de esta sopresa especial que he preparado para ti. ♡",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 10
    {
        type: "Fotografía",
        title: "Un recuerdo",
        text: "Hay momentos sencillos que terminan siendo los favoritos.",
        photo: "assets/fotos/FotoSalida.JPEG",
        song: "assets/audios/FANTÁSTICO.mp4",
        songName: "FANTÁSTICO"
    },

    // DÍA 11
    {
        type: "Cartita",
        title: "Algo que quería compartirte",
        text: "Quería compartirte esto porque pensé que podría gustarte. Así, sin más razón que esa solo queeria decirte que eres especial en mi vida. ",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 12
    {
        type: "Recuerdo",
        title: "Para papoi",
        text: "Papoi, este día es para recordate y hacerte saber que eres lo mejor que me ha pasado en el año. ",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 13
    {
        type: "Cartita",
        title: "Un detalle sin motivo",
        text: "Ya estamos a mas de la mitad de este calendario, espero haberte sacado varias sonrisas y que disfrutes lo que viene mas adelante",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 14
    {
        type: "Canción",
        title: "Esta canción es para ti",
        text: "Esta canción me hizo pensar en ti. Gracias a ti conoci a alguien que ",
        photo: "",
        song: "",
        songName: "Una canción especial"
    },

    // DÍA 15
    {
        type: "Cartita",
        title: "Para mi niña",
        text: "Aprovecho el dia de hoy para decirte que a pesar del miedo que tengas a todo lo que se viene yo siempre estare para apoyarte aun cuando el mundo se te venga abajo. Tq",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 16
    // DÍA ESPECIAL: tarjeta extra grande (4 columnas x 3 filas en escritorio).
    {
        type: "Detalle",
        title: "Un día especial ♡",
        text: "No se necesita ser un día especial para poder recordarte lo especial e importante que eres en mi vida, ya que cada dia es especial a tu lado. 💕",
        photo: "assets/fotos/FotoSpiderman.JPEG",
        song: "assets/audios/It's Been A Long Long Time.mp4",
        songName: "It's Been A Long Long Time"
    },

    // DÍA 17
    {
        type: "Fotografía",
        title: "Una cosita bonita",
        text: "",
        photo: "assets/fotos/FotoPelicula.JPEG",
        song: "",
        songName: ""
    },

    // DÍA 18
    {
        type: "Recuerdo",
        title: "Un recuerdo especial",
        text: "No todos los recuerdos tienen que ser enormes para ser especiales. A veces basta con haber coincidido.",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 19
    {
        type: "Cartita",
        title: "Para la mujer mas hermosa",
        text: "Recordarte que cada dia siempre mis ojos te seguiran viendo como la mas hermosa de todas, mi corazón siempre te elgira y mi mente siempre pensara en ti.",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 20
    {
        type: "Canción",
        title: "Un poquito de música",
        text: "Existen canciones que a veces dicen mucho más que las palabras que nos cuestan decir. En ti voy a gastar todos mis te amos.",
        photo: "",
        song: "assets/audios/CaritaLinda.mp4",
        songName: "Una canción de nostros"
    },

    // DÍA 21
    {
        type: "Cartita",
        title: "Casi llega la sorpresa",
        text: "Ya casi termina nuestro pequeño calendario. Gracias por abrir una ventanita cada día.",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 22
    {
        type: "Recuerdo",
        title: "Recordar a veces es bueno",
        text: "Recuerdos y pensamientos del mismo momento donde quisiera estar una y otra vez",
        photo: "assets/fotos/FotoPosada.JPEG",
        song: "",
        songName: ""
    },

    // DÍA 23
    {
        type: "Nota",
        title: "Guarda este momentito",
        text: "Ya casi es Navidad y lo único que quiero como regalo es poder tenerte a mi lado ",
        photo: "",
        song: "",
        songName: ""
    },

    // DÍA 24
    // DÍA ESPECIAL: tarjeta extra grande (4 columnas x 3 filas en escritorio).
    {
        type: "Sorpresa",
        title: "Para mi estrellita ✨",
        text: "Entre tantas cosas bonitas que tiene diciembre, me alegra que una de ellas haya sido coincidir contigo, estrellita. Lo mejor lleva tiempo y se va construyendo al paso de el, “No nos cansemos de hacer el bien, porque a su debido tiempo cosecharemos si no nos damos por vencidos” ~ Gálatas 6:9 ✨",
        photo: "assets/fotos/CuponSorpresa.png",
        song: "",
        songName: ""
    }
];
