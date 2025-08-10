
const newsData = [
    {
        "titulo": "Campaña de recolección de alimentos",
        "fecha": "2025-08-01",
        "descripcion": "Lanzamos nuestra nueva campaña para recolectar alimentos no perecederos para familias en situación vulnerable."
    },
    {
        "titulo": "Nueva alianza con empresas locales",
        "fecha": "2025-07-15",
        "descripcion": "Establecimos partnerships estratégicos con 5 empresas locales para generar empleos sostenibles."
    },
    {
        "titulo": "Programa de becas estudiantiles",
        "fecha": "2025-07-01",
        "descripcion": "Inauguramos nuestro programa de becas que beneficiará a 50 estudiantes de escasos recursos."
    }
];


document.addEventListener("DOMContentLoaded", function(){
    initializeNews();
    initializeContactForm();
    initializeSmoothScrolling();
    initializeHeaderEffects();
});


function initializeNews() {
    const newsContainer = document.getElementById("news-container");
    
    newsData.forEach(noticia => {
        const div = document.createElement("div");
        div.classList.add("col-md-6", "col-lg-4");
        div.innerHTML = `
            <div class="news-card">
                <div class="news-date">${formatDate(noticia.fecha)}</div>
                <h5 class="news-title">${noticia.titulo}</h5>
                <p class="text-muted">${noticia.descripcion}</p>
            </div>
        `;
        newsContainer.appendChild(div);
    });
}


function initializeContactForm() {
    const form = document.getElementById("contact-form");
    

    form.addEventListener("submit", function(e){
        e.preventDefault();
        if (validateForm()) {
            showSuccess();
            form.reset();
        }
    });


    document.getElementById("name").addEventListener("blur", validateName);
    document.getElementById("email").addEventListener("blur", validateEmail);
    document.getElementById("phone").addEventListener("blur", validatePhone);
    document.getElementById("message").addEventListener("blur", validateMessage);
}


function formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('es-ES', options);
}


function validateName() {
    const name = document.getElementById("name").value.trim();
    
    if (name.length < 2) {
        showError("name-error");
        return false;
    } else {
        hideError("name-error");
        return true;
    }
}

function validateEmail() {
    const email = document.getElementById("email").value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
        showError("email-error");
        return false;
    } else {
        hideError("email-error");
        return true;
    }
}

function validatePhone() {
    const phone = document.getElementById("phone").value.trim();
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{7,15}$/;
    
    if (phone !== "" && !phoneRegex.test(phone)) {
        showError("phone-error");
        return false;
    } else {
        hideError("phone-error");
        return true;
    }
}

function validateMessage() {
    const message = document.getElementById("message").value.trim();
    
    if (message.length < 10) {
        showError("message-error");
        return false;
    } else {
        hideError("message-error");
        return true;
    }
}

function validateForm() {
    const nameValid = validateName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const messageValid = validateMessage();
    
    return nameValid && emailValid && phoneValid && messageValid;
}


function showError(elementId) {
    document.getElementById(elementId).style.display = "block";
}

function hideError(elementId) {
    document.getElementById(elementId).style.display = "none";
}

function showSuccess() {
    const successMessage = document.getElementById("success-message");
    successMessage.style.display = "block";

    setTimeout(() => {
        successMessage.style.display = "none";
    }, 5000);
}


function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}


function initializeHeaderEffects() {
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.custom-header');
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(44, 82, 130, 0.95)';
        } else {
            header.style.backgroundColor = '';
        }
    });
}


function loadNewsFromJSON() {
    fetch("news.json")
        .then(response => response.json())
        .then(data => {
            const newsContainer = document.getElementById("news-container");
            newsContainer.innerHTML = '';
            
            data.forEach(noticia => {
                const div = document.createElement("div");
                div.classList.add("col-md-6", "col-lg-4");
                div.innerHTML = `
                    <div class="news-card">
                        <div class="news-date">${formatDate(noticia.fecha)}</div>
                        <h5 class="news-title">${noticia.titulo}</h5>
                        <p class="text-muted">${noticia.descripcion || 'Descripción no disponible'}</p>
                    </div>
                `;
                newsContainer.appendChild(div);
            });
        })
        .catch(error => {
            console.error('Error al cargar noticias:', error);
            initializeNews();
        });
}