
  // Cargar usuarios desde localStorage
  let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

  // Productos disponibles
  const productos = [
    {
      id: 1,
      nombre: "Pulsera de Cuero",
      precio: 10000,
      imagen: "https://th.bing.com/th/id/R.2254879e0e757a6a8bf1dd613e20c2a7?rik=IYBdRhaHlyEFMQ&pid=ImgRaw&r=0"
    },
    {
      id: 2,
      nombre: "Pulsera de Cuentas",
      precio: 6000,
      imagen: "https://tse2.mm.bing.net/th/id/OIP.1b-v8y_qmeORAGZuXo3KmwHaG3?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 3,
      nombre: "Pulsera de Plata",
      precio: 30000,
      imagen: "https://laminadeplata.com/wp-content/uploads/2021/04/DSC05173-768x768.jpg"
    },
    {
      id: 4,
      nombre: "Pulsera de Amistad",
      precio: 6000,
      imagen: "https://th.bing.com/th/id/OIP.gIpdQ63huj936JB3poHa7gHaDt?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 5,
      nombre: "Pulsera Personalizada",
      precio: 12000,
      imagen: "https://tse3.mm.bing.net/th/id/OIP.FbYQMNPHtUCN6x9CZOXtMgAAAA?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    }
  ];

  let carrito = [];

  function mostrarRegistro() {
    const form = document.getElementById("registroForm");
    form.style.display = form.style.display === "none" ? "block" : "none";
  }

  function iniciarSesion() {
    const user = document.getElementById("usuario").value;
    const pass = document.getElementById("clave").value;

    const existe = usuarios.find(u => u.user === user && u.pass === pass);

    if (existe) {
      document.getElementById("loginPage").style.display = "none";
      document.getElementById("storePage").style.display = "block";
      cargarProductos();
    } else {
      alert("Usuario o contraseña incorrectos.");
    }
  }

  function registrarUsuario() {
    const user = document.getElementById("nuevoUsuario").value;
    const pass = document.getElementById("nuevaClave").value;

    if (user === "" || pass === "") {
      alert("Por favor completa todos los campos.");
      return;
    }

    const yaExiste = usuarios.find(u => u.user === user);

    if (yaExiste) {
      alert("Ese usuario ya existe.");
    } else {
      usuarios.push({ user, pass });
      localStorage.setItem("usuarios", JSON.stringify(usuarios));
      alert("Registro exitoso. Ahora puedes iniciar sesión.");
      document.getElementById("nuevoUsuario").value = "";
      document.getElementById("nuevaClave").value = "";
    }
  }

  function cargarProductos() {
    const contenedor = document.getElementById("productsContainer");
    contenedor.innerHTML = "";
    productos.forEach(p => {
      const div = document.createElement("div");
      div.className = "product";
      div.innerHTML = `
        <img src="${p.imagen}" alt="${p.nombre}">
        <h3>${p.nombre}</h3>
        <p>Precio: $${p.precio.toLocaleString()}</p>
        <button onclick="agregarCarrito(${p.id})">Agregar al carrito</button>
      `;
      contenedor.appendChild(div);
    });
  }

  function agregarCarrito(id) {
    const producto = productos.find(p => p.id === id);
    carrito.push(producto);
    actualizarCarrito();
  }

  function quitarDelCarrito(index) {
    carrito.splice(index, 1);
    actualizarCarrito();
  }

  function actualizarCarrito() {
    const lista = document.getElementById("cartList");
    const total = document.getElementById("total");
    lista.innerHTML = "";
    let suma = 0;

    carrito.forEach((item, index) => {
      const li = document.createElement("li");
      li.innerHTML = `
        ${item.nombre} - $${item.precio.toLocaleString()}
        <button onclick="quitarDelCarrito(${index})">Quitar</button>
      `;
      lista.appendChild(li);
      suma += item.precio;
    });

    total.textContent = suma.toLocaleString();
  }

  function comprarCarrito() {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío.");
      return;
    }

    const resumen = carrito.map(item => `- ${item.nombre} ($${item.precio.toLocaleString()})`).join('\n');
    const total = carrito.reduce((suma, item) => suma + item.precio, 0);

    const mensaje = encodeURIComponent(`Hola, me gustaría comprar:\n${resumen}\nTotal: $${total.toLocaleString()}`);

    const correoTienda = "fuentesargelvanessaalezandra@gmail.com";

    window.location.href = `mailto:${correoTienda}?subject=Nuevo pedido desde la tienda&body=${mensaje}`;

    carrito = [];
    actualizarCarrito();
  }

  function cerrarSesion() {
    document.getElementById("storePage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
  }