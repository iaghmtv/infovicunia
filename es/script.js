// Variables para llevar el control del estado
let currentScreen = 'screen-1';
let galleryData = []; // Almacenará las imágenes y descripciones de la galería
let currentImageIndex = 0; // Índice de la imagen actual en la galería
let galleryInterval = null; // Intervalo para cambio automático

let stageVisited = {
    'screen-3': false,
    'screen-4': false,
    'screen-5': false
};

function goToScreen(screenId) {
    // Ocultar pantalla actual
    document.getElementById(currentScreen).classList.remove('active');
    
    // Mostrar nueva pantalla
    document.getElementById(screenId).classList.add('active');
    
    // Actualizar variable
    currentScreen = screenId;

    if (screenId !== 'screen-12' && galleryInterval) {
        clearInterval(galleryInterval);
        galleryInterval = null;
    }

    // Registrar si se visitó una etapa y actualizar su botón para cuando volvamos
    if (stageVisited[screenId] !== undefined) {
        stageVisited[screenId] = true;
        updateStageButton(screenId);
    }

    // Actualizar texto de debug si está visible
    document.getElementById('debug-screen-id').innerText = screenId;

    // Manejar visibilidad de la barra de navegación
    const nav = document.getElementById('bottom-nav');
    // Ocultar nav en pantalla 1 y en los mapas (pantalla 9 y 11)
    if (screenId === 'screen-1' || screenId === 'screen-9' || screenId === 'screen-11') {
        nav.classList.add('hidden');
    } else {
        nav.classList.remove('hidden');
        updateNavActiveState(screenId);
    }
}

function updateStageButton(screenId) {
    // Primero resetear todas las etapas a su estado original (celeste con icono oscuro)
    const etapas = [
        { btn: '.btn-etapa1', icon: 'icon-etapa1', oscuro: 'assets/pantalla2/icono1oscuro.png' },
        { btn: '.btn-etapa2', icon: 'icon-etapa2', oscuro: 'assets/pantalla2/icono2oscuro.png' },
        { btn: '.btn-etapa3', icon: 'icon-etapa3', oscuro: 'assets/pantalla2/icono3oscuro.png' }
    ];

    etapas.forEach(etapa => {
        const elBtn = document.querySelector(etapa.btn);
        const elIcon = document.getElementById(etapa.icon);
        if (elBtn && elIcon) {
            elBtn.classList.remove('visited');
            elBtn.classList.add('unvisited');
            elIcon.src = etapa.oscuro;
        }
    });

    // Ahora aplicar el estado "visitado" solo a la etapa actual
    let btnClass, iconId, imgClaro;
    if (screenId === 'screen-3') {
        btnClass = '.btn-etapa1';
        iconId = 'icon-etapa1';
        imgClaro = 'assets/pantalla2/icono1claro.png';
    } else if (screenId === 'screen-4') {
        btnClass = '.btn-etapa2';
        iconId = 'icon-etapa2';
        imgClaro = 'assets/pantalla2/icono2claro.png';
    } else if (screenId === 'screen-5') {
        btnClass = '.btn-etapa3';
        iconId = 'icon-etapa3';
        imgClaro = 'assets/pantalla2/icono3claro.png';
    }

    const btn = document.querySelector(btnClass);
    const icon = document.getElementById(iconId);
    
    if (btn && icon) {
        btn.classList.remove('unvisited');
        btn.classList.add('visited');
        icon.src = imgClaro;
    }
}

function updateNavActiveState(screenId) {
    // Quitar clase active de todos
    const items = document.querySelectorAll('.nav-item');
    items.forEach(item => item.classList.remove('active'));

    // Asignar active según pantalla
    let activeIndex = -1;
    switch(screenId) {
        case 'screen-2': activeIndex = 0; break; // Inicio (Menú)
        case 'screen-3': activeIndex = 1; break; // Etapa 1
        case 'screen-4': activeIndex = 2; break; // Etapa 2
        case 'screen-5': activeIndex = 3; break; // Etapa 3
        case 'screen-6': 
        case 'screen-7':
        case 'screen-8':
        case 'screen-9':
        case 'screen-11':
            activeIndex = 4; break; // Próx Pasos
        case 'screen-10': 
        case 'screen-12':
            activeIndex = 5; break; // Datos
    }

    if (activeIndex !== -1 && items[activeIndex]) {
        items[activeIndex].classList.add('active');
    }
}

// Función para mostrar la galería de imágenes
function showGallery(screenId, startIndex, showControls = false) {
    const dynamicImage = document.getElementById('dynamic-data-image');

    // Asegurarse de que galleryData esté cargada
    if (galleryData.length === 0) {
        const dataItems = document.querySelectorAll('#screen-10 .timeline-item-datos');
        dataItems.forEach(item => {
            galleryData.push({
                image: item.dataset.image,
                description: item.dataset.description
            });
        });
    }

    currentImageIndex = startIndex;
    updateGalleryImage();
    goToScreen(screenId);

    if (galleryInterval) clearInterval(galleryInterval);
    
    // Mostrar u ocultar controles manuales
    const controls = document.getElementById('gallery-controls');
    if (controls) {
        if (showControls) {
            controls.style.display = 'flex';
        } else {
            controls.style.display = 'none';
        }
    }
}

// Función para actualizar la imagen y descripción de la galería
function updateGalleryImage() {
    const dynamicImage = document.getElementById('dynamic-data-image');

    if (galleryData.length > 0 && currentImageIndex >= 0 && currentImageIndex < galleryData.length) {
        // Añadir efecto de transición
        dynamicImage.style.opacity = 0;
        dynamicImage.style.transform = 'scale(0.98)';
        
        setTimeout(() => {
            dynamicImage.src = galleryData[currentImageIndex].image;
            dynamicImage.style.opacity = 1;
            dynamicImage.style.transform = 'scale(1)';
        }, 200); // 200ms para hacer fade out antes de cargar la nueva
    }
}

// Función para navegar a la imagen anterior
function prevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryData.length) % galleryData.length;
    updateGalleryImage();
}

// Función para navegar a la imagen siguiente
function nextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryData.length;
    updateGalleryImage();
}

// Funciones para Zoom de Mapas
function openMapZoom(imgSrc) {
    const modal = document.getElementById('map-zoom-modal');
    const zoomedImg = document.getElementById('zoomed-map-img');
    if (modal && zoomedImg) {
        zoomedImg.src = imgSrc;
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
        }, 10);
    }
}

function closeMapZoom() {
    const modal = document.getElementById('map-zoom-modal');
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Asegurarse de que la nav bar esté oculta en la pantalla 1
    if (currentScreen === 'screen-1') {
        document.getElementById('bottom-nav').classList.add('hidden');
    }
});

// Lógica para Debug Panel (Tecla P)
document.addEventListener('keydown', (event) => {
    // Verifica si la tecla presionada es la 'P' (mayúscula o minúscula)
    if (event.key === 'p' || event.key === 'P') {
        const debugPanel = document.getElementById('debug-panel');
        debugPanel.classList.toggle('hidden');
        
        // Asegurarse de que muestre la pantalla actual al abrirse
        if (!debugPanel.classList.contains('hidden')) {
            document.getElementById('debug-screen-id').innerText = currentScreen;
        }
    }
});

// Lógica para Pantalla 10 (Datos Cortos) y Pantalla 12 (Detalle de Imagen)
document.addEventListener('DOMContentLoaded', () => {
    const dataItems = document.querySelectorAll('#screen-10 .timeline-item-datos');
    // const dynamicImage = document.getElementById('dynamic-data-image'); // Ya no se usa directamente aquí

    dataItems.forEach((item, index) => {
        item.addEventListener('click', () => {
            // const imageUrl = item.dataset.image; // Ya no se usa directamente aquí
            // const imageDescription = item.dataset.description; // Ya no se usa directamente aquí
            showGallery('screen-12', index); // Pasa el índice para cargar la imagen correcta
        });
    });
});