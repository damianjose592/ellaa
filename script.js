/* FUNCIONES SUPERIORES */

const mensajesAmor = [
    "Resultado: Imposible no amarte ❤️",
    "Resultado: Te amo más que ayer, menos que mañana 💕",
    "Resultado: Eres mi persona favorita en el mundo 🌍",
    "Resultado: Mi corazón late solo por ti 💓",
    "Resultado: Contigo todo es mejor ✨"
];

const mensajesAzar = [
    "Te amaré hoy 💕",
    "Te amaré mañana 💖",
    "Te amaré siempre 💍",
    "Te amaré en esta vida y en todas las demás 🌟",
    "Te amaré hasta el infinito y más allá 🚀",
    "Te amaré bajo la lluvia y bajo el sol ☀️",
    "Te amaré cada segundo de mi existencia ⏰"
];

const razonesTeAmo = [
    "Por tu sonrisa que ilumina mis días ☀️",
    "Por la paz que me das cuando estoy contigo 🕊️",
    "Por la forma en que me miras 👀",
    "Por tu abrazo que se siente como hogar 🏠",
    "Por hacer especial cada momento simple ✨",
    "Por impulsarme a ser mejor persona 📈",
    "Por confiar en mí incluso cuando dudo 🤝",
    "Por tu risa que alegra mi corazón 😊",
    "Por respetar mis sueños y acompañarlos 🌟",
    "Por entender mis silencios 🤫",
    "Por tu mirada llena de sinceridad 💫",
    "Por celebrar mis logros como propios 🎉",
    "Por tu apoyo incondicional 💪",
    "Por tu cariño constante y real 💖",
    "Por darle sentido a mis días 🌈",
    "Por escucharme sin juzgarme 👂",
    "Por tu fortaleza y tu dulzura 🌸",
    "Por permitirme ser yo sin máscaras 🎭",
    "Por siempre encontrar la manera de hacerme sonreír 😄",
    "Por inspirarme a soñar en grande 🚀",
    "Por tu voz que calma cualquier tormenta 🌊",
    "Por creer en nuestro futuro 🔮",
    "Por hacerme sentir importante ⭐",
    "Por tu corazón noble y sincero 💝",
    "Por convertir momentos ordinarios en recuerdos inolvidables 📸",
    "Por compartir conmigo tus pensamientos más profundos 💭",
    "Por tu paciencia conmigo ⏳",
    "Por motivarme a no rendirme 💪",
    "Por cuidar cada detalle 🔍",
    "Por tu ternura que equilibra todo ⚖️",
    "Por elegir quedarte incluso en días difíciles 🌧️",
    "Por demostrar que el amor es real 💕",
    "Por tu presencia que me tranquiliza 🧘",
    "Por ser mi mejor compañía 👫",
    "Por buscar soluciones en vez de problemas 🔧",
    "Por hacerme sentir afortunado 🍀",
    "Por tu forma auténtica de querer 💗",
    "Por ayudarme a ver lo bueno en todo 🌻",
    "Por construir conmigo algo hermoso 🏗️",
    "Por cambiar mi vida para mejor desde que llegaste 🌟"
];

let razonesUsadas = [];

let noClickCount = 0;
const mensajesNo = [
    "¿Estás segura? 🥺",
    "Piénsalo bien... 💭",
    "Dale otra oportunidad al botón SÍ 💝",
    "El botón SÍ se ve más bonito, ¿no crees? ✨",
    "Creo que tu dedo resbaló hacia el botón equivocado 😅",
    "El universo dice que deberías presionar SÍ 🌌",
    "Última oportunidad... el botón SÍ te está esperando 💖",
    "¿En serio? Mira qué grande está el botón SÍ 👀",
    "Tu corazón dice SÍ, solo tu dedo dice NO 💕",
    "Las estrellas se alinean para que digas SÍ ⭐",
    "Hasta la luna te está diciendo que presiones SÍ 🌙",
    "¿Segura? El botón SÍ tiene mejor energía 🔮",
    "Mmm... creo que necesitas anteojos, el botón SÍ está aquí 👓",
    "El botón NO está triste, mejor presiona SÍ 😢",
    "¿Cuántas veces más vas a presionar NO? 🤔",
    "El botón SÍ promete no morderte 😊",
    "Vamos, sabes que quieres presionar SÍ 💗",
    "El destino dice: presiona SÍ ✨",
    "Tu alma gemela está en el botón SÍ 👫",
    "¿Ves cómo crece el botón SÍ? Es una señal 📈",
    "El amor verdadero está a un clic de distancia... en el SÍ 💘",
    "Presionar NO no te hará más fuerte, pero SÍ te hará más feliz 😄",
    "¿Jugamos a las escondidas? El SÍ siempre gana 🙈",
    "Tu futuro yo te agradecerá haber presionado SÍ 🔮",
    "El botón NO está sobrevalorado, prueba el SÍ 🎯",
    "Estadísticamente, el 100% de las personas felices presionaron SÍ 📊",
    "¿Sabías que el SÍ tiene poderes mágicos? ✨",
    "El NO es temporal, el SÍ es para siempre 💍",
    "Tu corazón late más rápido cerca del botón SÍ 💓",
    "Presiona SÍ y desbloquea el nivel de felicidad máxima 🎮",
    "El botón NO está cansado, dale un descanso 😴",
    "¿Cuántas señales más necesitas? ¡SÍ! 🚦",
    "El amor llama a tu puerta... está en el botón SÍ 🚪",
    "Presionar NO es como rechazar un cachorro 🐶",
    "El SÍ tiene descuento hoy, aprovecha 🏷️",
    "Tu ángel guardián te susurra: presiona SÍ 👼",
    "El botón SÍ tiene WiFi gratis 📶",
    "¿Ves ese brillo? Es el botón SÍ llamándote ✨",
    "El NO es aburrido, el SÍ es una aventura 🎢",
    "Presiona SÍ y activa el modo amor infinito ♾️"
];

function limpiarContenido(){
    const result = document.getElementById("result");
    result.innerHTML = "";
    result.style.fontSize = "";
    result.style.background = "";
    result.style.padding = "";
    result.style.borderRadius = "";
    result.style.border = "";
    result.style.boxShadow = "";
    document.getElementById("letterBox").style.display = "none";
}

function amor(){
    limpiarContenido();
    const mensaje = mensajesAmor[Math.floor(Math.random() * mensajesAmor.length)];
    const result = document.getElementById("result");
    result.innerHTML = mensaje;
    result.style.animation = "none";
    setTimeout(() => result.style.animation = "fadeIn 0.5s ease-in", 10);
    resetearBotones();
}

function azar(){
    limpiarContenido();
    const mensaje = mensajesAzar[Math.floor(Math.random() * mensajesAzar.length)];
    const result = document.getElementById("result");
    result.innerHTML = mensaje;
    result.style.animation = "none";
    setTimeout(() => result.style.animation = "fadeIn 0.5s ease-in", 10);
    resetearBotones();
}

function mostrarRazon(){
    limpiarContenido();
    
    // Si ya se usaron todas las razones, reiniciar
    if (razonesUsadas.length === razonesTeAmo.length) {
        razonesUsadas = [];
    }
    
    // Obtener razones disponibles
    let razonesDisponibles = razonesTeAmo.filter((razon, index) => !razonesUsadas.includes(index));
    
    // Seleccionar una razón aleatoria de las disponibles
    let indiceAleatorio = Math.floor(Math.random() * razonesDisponibles.length);
    let razon = razonesDisponibles[indiceAleatorio];
    
    // Marcar como usada
    let indiceOriginal = razonesTeAmo.indexOf(razon);
    razonesUsadas.push(indiceOriginal);
    
    const result = document.getElementById("result");
    result.innerHTML = razon;
    result.style.animation = "none";
    result.style.fontSize = "1.4em";
    result.style.background = "linear-gradient(135deg, rgba(255, 105, 180, 0.2), rgba(255, 182, 193, 0.2))";
    result.style.padding = "20px";
    result.style.borderRadius = "15px";
    result.style.border = "2px solid rgba(255, 105, 180, 0.4)";
    result.style.boxShadow = "0 0 20px rgba(255, 105, 180, 0.3)";
    setTimeout(() => result.style.animation = "fadeIn 0.5s ease-in", 10);
    resetearBotones();
    
    // Crear corazones flotantes
    for(let i = 0; i < 5; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.innerHTML = '💖';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(heart);
            setTimeout(() => heart.remove(), 3000);
        }, i * 200);
    }
}


/* CARTA EFECTO ESCRITURA */

function mostrarCarta(){
    limpiarContenido();
    resetearBotones();
    const text=`Mi amor,

No sé exactamente en qué momento pasaste de ser alguien especial a convertirte en mi lugar favorito en el mundo. Solo sé que desde que llegaste a mi vida, todo tiene un color distinto, una luz más suave y un sentido más profundo.

Contigo entendí que el amor no es solo decir "te quiero", sino demostrarlo en los detalles pequeños: en las miradas que hablan sin palabras, en las risas que se quedan grabadas en el alma, en esa paz que siento cuando estás cerca. Eres mi calma en medio del caos, mi alegría en los días grises y mi impulso cuando siento que me falta fuerza.

Admiro tu manera de ser, tu sonrisa que ilumina incluso mis pensamientos, tu forma de abrazar que hace que el mundo desaparezca por un momento. Contigo aprendí que el amor verdadero no pesa, no duele, no limita… el amor verdadero libera, construye y transforma.

Si algún día dudas de lo importante que eres para mí, recuerda esto: eres la persona con la que quiero compartir mis sueños, mis metas, mis miedos y cada uno de mis logros. Eres esa casualidad que se volvió mi destino favorito.

Gracias por existir. Gracias por elegirme. Gracias por hacer que mi corazón tenga un nombre… el tuyo.

Te amo hoy, mañana y en cada versión del futuro que me toque vivir.

Siempre tuyo. ❤️`;

    const box=document.getElementById("letterBox");
    const envelope = document.getElementById("envelope");
    const letter=document.getElementById("letterText");
    box.style.display="block";
    
    // Abrir sobre
    setTimeout(() => {
        envelope.classList.add("open");
    }, 300);
    
    // Escribir carta
    setTimeout(() => {
        letter.innerHTML="";
        let i=0;
        function type(){
            if(i<text.length){
                letter.innerHTML+=text.charAt(i);
                i++;
                setTimeout(type, 20);
            }
        }
        type();
    }, 1500);
}

/* LÓGICA COMPLETA SI / NO */

let yesSize = 1;
let noSize = 1;
let screenFilled = false;

let yesBtn;
let noBtn;

function inicializarBotones() {
    yesBtn = document.getElementById("yesBtn");
    noBtn = document.getElementById("noBtn");
}

function noLove(){
    noClickCount++;
    
    // Seleccionar mensaje aleatorio
    const noCounter = document.getElementById("noCounter");
    const mensajeAleatorio = mensajesNo[Math.floor(Math.random() * mensajesNo.length)];
    
    noCounter.style.animation = 'none';
    setTimeout(() => {
        noCounter.innerHTML = mensajeAleatorio;
        noCounter.style.animation = 'messageGlow 1.5s ease-in-out infinite, messageBounce 0.5s ease-out';
    }, 10);

    yesSize += 0.5;
    noSize -= 0.05;

    if(noSize < 0.2) noSize = 0.2;

    yesBtn.style.transform = `scale(${yesSize})`;
    noBtn.style.transform = `scale(${noSize})`;

    // mover solo sí y no
    moverBoton(yesBtn);
    moverBoton(noBtn);

    // cuando sí llena pantalla
    if(yesSize >= 8 && !screenFilled){

        screenFilled = true;

        yesBtn.style.position="fixed";
        yesBtn.style.left="0";
        yesBtn.style.top="0";
        yesBtn.style.width="100vw";
        yesBtn.style.height="100vh";
        yesBtn.style.borderRadius="0";
        yesBtn.style.fontSize="3em";

        noBtn.style.display="none";
    }
}

function yesLove(){
    // Mostrar celebración inmediatamente si no se ha llenado la pantalla
    if(!screenFilled) {
        document.querySelector(".container").style.display="none";
        document.getElementById("celebration").style.display="block";
        document.body.style.transition = "box-shadow 1s ease-in";
        document.body.style.boxShadow="0 0 200px 80px #ff4d6d inset";
        lanzarCorazones();
        return;
    }

    const container = document.querySelector(".container");
    container.style.transition = "opacity 0.5s ease-out";
    container.style.opacity = "0";
    
    setTimeout(() => {
        container.style.display="none";
        document.getElementById("celebration").style.display="block";
        document.body.style.transition = "box-shadow 1s ease-in";
        document.body.style.boxShadow="0 0 200px 80px #ff4d6d inset";
    }, 500);

    lanzarCorazones();
}

function moverBoton(boton){
    boton.style.position="fixed";
    boton.style.left=Math.random()*80+"vw";
    boton.style.top=Math.random()*80+"vh";
    boton.style.transition="all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)";
}

function lanzarCorazones(){
    for(let i=0;i<120;i++){
        setTimeout(() => {
            const heart=document.createElement("div");
            heart.className="heart";
            heart.innerHTML="💖";
            heart.style.left=Math.random()*100+"vw";
            heart.style.fontSize=(Math.random()*30+20)+"px";
            heart.style.animationDelay = Math.random() * 2 + "s";
            document.body.appendChild(heart);
            setTimeout(()=>heart.remove(),6000);
        }, i * 30);
    }
}

function resetearBotones(){
    yesSize = 1;
    noSize = 1;
    screenFilled = false;
    noClickCount = 0;
    document.getElementById("noCounter").innerHTML = "";
    
    yesBtn.style.transform = "scale(1)";
    yesBtn.style.position = "static";
    yesBtn.style.width = "auto";
    yesBtn.style.height = "auto";
    yesBtn.style.borderRadius = "30px";
    yesBtn.style.fontSize = "1em";
    
    noBtn.style.transform = "scale(1)";
    noBtn.style.position = "static";
    noBtn.style.display = "inline-block";
}

/* SECUENCIA DE INTRODUCCIÓN */

window.addEventListener('DOMContentLoaded', () => {
    console.log('DOM cargado');
    crearCieloEstrellado();
    inicializarBotones();
});

function crearCieloEstrellado() {
    const container = document.getElementById('stars-container');
    console.log('Creando cielo estrellado...');
    
    // Crear muchas estrellas de diferentes tamaños
    for (let i = 0; i < 200; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Asignar tamaño aleatorio
        const size = Math.random();
        if (size < 0.6) {
            star.classList.add('small');
        } else if (size < 0.9) {
            star.classList.add('medium');
        } else {
            star.classList.add('large');
        }
        
        // Posición aleatoria
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        
        // Delay aleatorio para el parpadeo
        star.style.animationDelay = Math.random() * 3 + 's';
        
        container.appendChild(star);
    }
    
    console.log('Cielo estrellado creado con 200 estrellas');
}

/* Funciones de estrellas y rosas eliminadas */

/* MÚSICA DE FONDO */
const music = document.getElementById('backgroundMusic');
music.volume = 0.5;

// Intentar reproducir automáticamente
document.addEventListener('DOMContentLoaded', () => {
    // Intentar reproducir inmediatamente
    music.play().catch(() => {
        // Si falla, reproducir con cualquier interacción del usuario
        const iniciarMusica = () => {
            music.play();
            document.removeEventListener('click', iniciarMusica);
            document.removeEventListener('keydown', iniciarMusica);
            document.removeEventListener('touchstart', iniciarMusica);
        };
        
        document.addEventListener('click', iniciarMusica);
        document.addEventListener('keydown', iniciarMusica);
        document.addEventListener('touchstart', iniciarMusica);
    });
});

/* EFECTOS DE SONIDO - ELIMINADOS */

/* EFECTO DE PARTÍCULAS EN BOTONES */
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        crearParticulasCorazon(e.pageX, e.pageY);
    });
});

function crearParticulasCorazon(x, y) {
    for (let i = 0; i < 5; i++) {
        const heart = document.createElement('div');
        heart.className = 'particle-heart';
        heart.innerHTML = '💖';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = Math.random() * 10 + 10 + 'px';
        
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 50 + 30;
        heart.style.setProperty('--tx', Math.cos(angle) * distance + 'px');
        heart.style.setProperty('--ty', Math.sin(angle) * distance - 50 + 'px');
        
        document.body.appendChild(heart);
        
        setTimeout(() => heart.remove(), 1000);
    }
}

/* PANTALLA DE BIENVENIDA */
function mostrarContenidoPrincipal() {
    const welcomeScreen = document.getElementById('welcome-screen');
    const container = document.querySelector('.container');
    
    // Ocultar pantalla de bienvenida con animación
    welcomeScreen.style.opacity = '0';
    welcomeScreen.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        welcomeScreen.style.display = 'none';
        container.style.display = 'block';
        container.style.animation = 'fadeIn 1s ease-in';
    }, 500);
}


/* POEMA */
function mostrarPoema(){
    limpiarContenido();
    resetearBotones();
    
    const poema = `En la penumbra callada de mis noches
tu recuerdo arde como lámpara eterna,
y aunque la distancia se alce como muralla
no logra apagar la lumbre que en mí gobierna.

Cruzan los vientos leguas interminables,
viajan los suspiros por mares invisibles;
y en cada estrella que tiembla en lo alto
creo ver tus ojos, dulces e imposibles.

¡Oh, tirana distancia!, sombra severa,
que extiendes tus dominios entre su pecho y el mío;
más no sabes que el alma no conoce fronteras
ni obedece mandato alguno del frío.

Hay noches en que mi anhelo se desborda
como río que rompe su cauce y clama;
quisiera ser brisa que roce su frente,
ser latido secreto que su sangre inflama.

Ansío el instante de estrecharla en mis brazos,
como el peregrino ansía su tierra prometida;
reposar en su abrazo, tibio y sagrado,
y hallar en su mirada mi patria y mi vida.

Que cese el reloj su paso inclemente,
que el tiempo se incline ante nuestro querer;
y que al fin, rendida la vasta distancia,
pueda mi voz decirle al oído lo que arde en mi ser.

Pues aunque hoy nos separen caminos lejanos,
mi espíritu viaja donde ella está;
y en cada latido que pronuncia su nombre
le juro en silencio: pronto conmigo estará.`;

    const result = document.getElementById("result");
    result.innerHTML = poema;
    result.style.animation = "none";
    result.style.fontSize = "1.2em";
    result.style.background = "linear-gradient(135deg, rgba(138, 43, 226, 0.15), rgba(147, 112, 219, 0.15))";
    result.style.padding = "40px 30px";
    result.style.borderRadius = "20px";
    result.style.border = "2px solid rgba(147, 112, 219, 0.4)";
    result.style.boxShadow = "0 0 30px rgba(138, 43, 226, 0.3), inset 0 0 50px rgba(147, 112, 219, 0.1)";
    result.style.fontFamily = "'Georgia', 'Times New Roman', serif";
    result.style.fontStyle = "italic";
    result.style.lineHeight = "1.8";
    result.style.textAlign = "left";
    result.style.whiteSpace = "pre-line";
    result.style.color = "#e6d5ff";
    result.style.textShadow = "0 2px 10px rgba(138, 43, 226, 0.5)";
    result.style.maxWidth = "700px";
    result.style.margin = "30px auto";
    
    setTimeout(() => result.style.animation = "fadeIn 1s ease-in", 10);
    
    // Crear estrellas flotantes
    for(let i = 0; i < 8; i++) {
        setTimeout(() => {
            const star = document.createElement('div');
            star.className = 'floating-heart';
            star.innerHTML = '✨';
            star.style.left = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(star);
            setTimeout(() => star.remove(), 3000);
        }, i * 300);
    }
}
