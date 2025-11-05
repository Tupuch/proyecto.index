/* ---------- Partículas animadas mejoradas ---------- */
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let w, h;
let particles = [];

function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

function initParticles(count = 100) {
    particles = [];
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * w,
            y: Math.random() * h,
            r: Math.random() * 2 + 0.5,
            dx: (Math.random() - 0.5) * 0.5,
            dy: (Math.random() - 0.5) * 0.5,
            color: `rgba(0, ${170 + Math.random() * 85}, 255, ${0.3 + Math.random() * 0.5})`
        });
    }
}
initParticles();

function drawParticles() {
    ctx.clearRect(0, 0, w, h);
    
    // Dibujar conexiones entre partículas
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 100) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 170, 255, ${0.1 * (1 - distance/100)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    
    // Dibujar partículas
    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        
        p.x += p.dx;
        p.y += p.dy;
        
        if (p.x < 0 || p.x > w) p.dx *= -1;
        if (p.y < 0 || p.y > h) p.dy *= -1;
    });
    
    requestAnimationFrame(drawParticles);
}
drawParticles();

/* ---------- Lógica de la tienda ---------- */
const productos = {
    audifonos: {
        nombre: "Audífonos Inalámbricos SonicWave X9",
        precio: 250,
        img: "../proyecto/img/audifonos.jpg",
        detalles: [
            "Marca: ConectaTec",
            "Bluetooth 5.2 | Cancelación activa de ruido",
            "Micrófono con reducción de ruido avanzada",
            "Batería: 10 horas de reproducción continua",
            "Carga rápida USB-C | Estuche de carga incluido"
        ]
    },
    teclado: {
        nombre: "Teclado Mecánico RGB Titan K7",
        precio: 400,
        img: "../proyecto/img/teclado.jpg",
        detalles: [
            "Marca: ConectaTec Gear",
            "Switches TitanX Red (lineales)",
            "Iluminación RGB personalizable por tecla",
            "Cable trenzado desmontable tipo USB-C",
            "Estructura de aluminio anodizado"
        ]
    },
    mouse: {
        nombre: "Mouse Gamer Pro Hydra M5",
        precio: 180,
        img: "../proyecto/img/mouse.jpg",
        detalles: [
            "Marca: ConectaTec Gaming",
            "Sensor PixArt 7200 DPI ajustable",
            "6 botones programables con memoria integrada",
            "Cable 1.8m reforzado | RGB dinámico",
            "Diseño ergonómico para diestros"
        ]
    },
    smartwatch: {
        nombre: "Smartwatch ConectaTec X1 Elite",
        precio: 600,
        img: "../proyecto/img/smartwach.jpg",
        detalles: [
            "Pantalla AMOLED 1.4" táctil | Resistencia IP68",
            "Monitoreo cardíaco 24/7 con alertas",
            "Batería de 7 días en uso normal",
            "Compatible con Android/iOS",
            "GPS integrado | Notificaciones inteligentes"
        ]
    },
    camara: {
        nombre: "Cámara Web HD 1080p VisionCam C3",
        precio: 520,
        img: "../proyecto/img/camara.jpg",
        detalles: [
            "Marca: ConectaTec Optics",
            "Resolución 1080p @60fps | Micrófono estéreo",
            "Lente gran angular 120° ajustable",
            "Ideal para streaming y videollamadas",
            "Conectividad USB-C y clip ajustable universal"
        ]
    }
};

let carrito = [];
let numeroOrden = 1000; // Número base para las órdenes

function generarNumeroOrden() {
    numeroOrden++;
    return `ORD-${numeroOrden}`;
}

window.onload = () => {
    const contenedor = document.getElementById("lista-productos");
    for (let key in productos) {
        const p = productos[key];
        contenedor.innerHTML += `
        <div class="producto" onclick="abrirModal('${key}')">
            <img src="${p.img}" alt="${p.nombre}" class="producto-img">
            <div class="producto-content">
            <h3>${p.nombre}</h3>
            <p>${p.detalles[0]}</p>
            <div class="producto-precio">${p.precio}</div>
            </div>
        </div>`;
    }
};

function login() {
    const usuario = document.getElementById("usuario").value;
    const contrasena = document.getElementById("contrasena").value;
    if (usuario === "alumno" && contrasena === "2025") {
        document.getElementById("login-section").classList.add("hidden");
        document.getElementById("tienda-section").classList.remove("hidden");
        // EL BOTÓN DEL CARRITO SOLO SE MUESTRA CUANDO ESTÁS EN LA TIENDA
        document.getElementById("carrito-btn").classList.remove("hidden");
        mostrarMensaje("✅ ¡Bienvenido a ConectaTec!");
    } else {
        mostrarMensaje("❌ Usuario o contraseña incorrectos");
    }
}

function abrirModal(nombre) {
    const p = productos[nombre];
    const modal = document.getElementById("modal-producto");
    const contenido = document.getElementById("contenido-modal");
    contenido.innerHTML = `
    <div class="modal-producto">
        <div class="modal-producto-img">
        <img src="${p.img}" alt="${p.nombre}">
        </div>
        <div class="modal-producto-info">
        <h2>${p.nombre}</h2>
        <ul class="producto-detalles">
            ${p.detalles.map(d => `<li><i class="fas fa-check"></i> ${d}</li>`).join("")}
        </ul>
        <div class="producto-precio">${p.precio}</div>
        <button class="btn" onclick="agregarCarrito('${nombre}')">
            <i class="fas fa-cart-plus"></i> Agregar al Carrito
        </button>
        </div>
    </div>`;
    modal.style.display = "flex";
}

function agregarCarrito(nombre) {
    carrito.push(productos[nombre]);
    actualizarCarrito();
    mostrarMensaje(`✅ ${productos[nombre].nombre} agregado al carrito`);
    cerrarModal('modal-producto');
}

function actualizarCarrito() {
    document.querySelector(".carrito-count").innerText = carrito.length;
}

function abrirCarrito() {
    const modal = document.getElementById("modal-carrito");
    const contenido = document.getElementById("contenido-carrito");
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    
    if (carrito.length === 0) {
        contenido.innerHTML = `
        <div class="carrito-vacio">
            <i class="fas fa-shopping-cart"></i>
            <h3>Tu carrito está vacío</h3>
            <p>Agrega algunos productos para continuar</p>
        </div>`;
    } else {
        contenido.innerHTML = `
        <h2><i class="fas fa-shopping-cart"></i> Carrito de Compras</h2>
        <div class="carrito-items">
            ${carrito.map((p, index) => `
            <div class="carrito-item">
                <div class="carrito-item-info">
                <h4>${p.nombre}</h4>
                <p>${p.detalles[0]}</p>
                </div>
                <div class="carrito-item-precio">Q${p.precio}</div>
            </div>
            `).join("")}
        </div>
        <div class="carrito-total">
            <span>Total:</span>
            <span>Q${total}</span>
        </div>
        <div class="carrito-acciones">
            <button class="btn btn-outline" onclick="vaciarCarrito()">
            <i class="fas fa-trash"></i> Vaciar Carrito
            </button>
            <button class="btn" onclick="procesarPago()">
            <i class="fas fa-credit-card"></i> Proceder al Pago
            </button>
        </div>`;
    }
    modal.style.display = "flex";
}

function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
    cerrarModal('modal-carrito');
    mostrarMensaje("🗑️ Carrito vaciado");
}

function procesarPago() {
    if (carrito.length === 0) {
        mostrarMensaje("❌ El carrito está vacío");
        return;
    }
    
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    const contenido = document.getElementById("contenido-carrito");
    
    contenido.innerHTML = `
    <h2><i class="fas fa-credit-card"></i> Finalizar Compra</h2>
    <div class="pago-form">
        <div class="form-group">
        <label for="nombre-completo">Nombre Completo *</label>
        <input type="text" id="nombre-completo" placeholder="Juan Pérez García" required>
        </div>
        <div class="form-group">
        <label for="email">Correo Electrónico *</label>
        <input type="email" id="email" placeholder="juan.perez@email.com" required>
        </div>
        <div class="form-group">
        <label for="telefono">Teléfono *</label>
        <input type="tel" id="telefono" placeholder="+502 1234 5678" required>
        </div>
        <div class="form-group">
        <label for="direccion">Dirección de Envío *</label>
        <textarea id="direccion" placeholder="Calle, número, colonia, ciudad, departamento" rows="3" required></textarea>
        </div>
        <div class="form-group">
        <label for="tarjeta">Número de Tarjeta *</label>
        <input type="text" id="tarjeta" placeholder="1234 5678 9012 3456" maxlength="19" required>
        </div>
        <div class="form-group">
        <label for="nombre-tarjeta">Nombre en la Tarjeta *</label>
        <input type="text" id="nombre-tarjeta" placeholder="JUAN PEREZ" required>
        </div>
        <div class="form-group fecha-cvv">
        <div>
            <label for="fecha-vencimiento">Fecha Vencimiento *</label>
            <input type="text" id="fecha-vencimiento" placeholder="MM/AA" maxlength="5" required>
        </div>
        <div>
            <label for="cvv">CVV *</label>
            <input type="text" id="cvv" placeholder="123" maxlength="3" required>
        </div>
        </div>
        <div class="carrito-total">
        <span>Total a Pagar:</span>
        <span>Q${total}</span>
        </div>
        <div class="carrito-acciones">
        <button class="btn btn-outline" onclick="abrirCarrito()">
            <i class="fas fa-arrow-left"></i> Volver al Carrito
        </button>
        <button class="btn" onclick="confirmarPago()">
            <i class="fas fa-lock"></i> Confirmar Compra
        </button>
        </div>
    </div>`;
}

function confirmarPago() {
    // Obtener datos del formulario
    const nombreCompleto = document.getElementById("nombre-completo").value.trim();
    const email = document.getElementById("email").value.trim();
    const telefono = document.getElementById("telefono").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const tarjeta = document.getElementById("tarjeta").value;
    const nombreTarjeta = document.getElementById("nombre-tarjeta").value.trim();
    const fecha = document.getElementById("fecha-vencimiento").value;
    const cvv = document.getElementById("cvv").value;

    // Validaciones MUY SIMPLES - solo que no estén vacíos
    if (!nombreCompleto || !email || !telefono || !direccion || !tarjeta || !nombreTarjeta || !fecha || !cvv) {
        mostrarMensaje("❌ Completa todos los campos obligatorios (*)");
        return;
    }

    // SI PASA LAS VALIDACIONES, CONFIRMAR COMPRA
    const total = carrito.reduce((acc, p) => acc + p.precio, 0);
    const numeroOrden = generarNumeroOrden();
    
    // Limpiar carrito y mostrar confirmación
    carrito = [];
    actualizarCarrito();
    cerrarModal('modal-carrito');
    
    // Mostrar mensaje de COMPRA REALIZADA con número de orden
    mostrarMensaje(`✅ ¡COMPRA REALIZADA EXITOSAMENTE! Número de Orden: ${numeroOrden}`);
    
    // Mensaje adicional después de un tiempo
    setTimeout(() => {
        mostrarMensaje("📧 Se ha enviado un correo de confirmación a: " + email);
    }, 4000);
}

function cerrarModal(id) {
    document.getElementById(id).style.display = "none";
}

function cerrarAlExterior(event) {
    if (event.target === document.getElementById('modal-producto')) {
        cerrarModal('modal-producto');
    }
}

function cerrarCarritoExterior(event) {
    if (event.target === document.getElementById('modal-carrito')) {
        cerrarModal('modal-carrito');
    }
}

function mostrarMensaje(texto) {
    const mensaje = document.getElementById("mensaje");
    mensaje.innerHTML = `<i class="fas fa-info-circle"></i> ${texto}`;
    mensaje.classList.add("mostrar");
    setTimeout(() => {
        mensaje.classList.remove("mostrar");
    }, 4000);
}