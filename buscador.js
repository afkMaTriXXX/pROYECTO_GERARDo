(function () {
    const enSubcarpeta = window.location.pathname.includes("/productos/");
    const prefijoRuta = enSubcarpeta ? "../" : "";
    const rutaProductos = enSubcarpeta ? "" : "productos/";

    const CATALOGO_PHARMASHOP = [
        // Analgésicos
        { id: "analgesicos-producto-1", nombre: "Paracetamol", categoria: "Analgésicos", desc: "Analgésico y antipirético para dolor leve a moderado y fiebre." },
        { id: "analgesicos-producto-2", nombre: "Ibuprofeno", categoria: "Analgésicos", desc: "Antiinflamatorio y analgésico para dolor leve a moderado e inflamación." },
        { id: "analgesicos-producto-3", nombre: "Aspirina", categoria: "Analgésicos", desc: "Tabletas analgésicas para molestias ocasionales leves o moderadas." },
        { id: "analgesicos-producto-4", nombre: "Naproxeno", categoria: "Analgésicos", desc: "Analgésico y antiinflamatorio de acción prolongada para molestias musculares o articulares." },
        { id: "analgesicos-producto-5", nombre: "Gel analgésico", categoria: "Analgésicos", desc: "Fórmula tópica de rápida absorción para tensión o molestia muscular localizada." },
        { id: "analgesicos-producto-6", nombre: "Tabletas para dolor", categoria: "Analgésicos", desc: "Presentación oral práctica para el alivio de molestias cotidianas." },
        { id: "analgesicos-producto-7", nombre: "Analgésico infantil", categoria: "Analgésicos", desc: "Fórmula pediátrica para fiebre y molestias leves en niños." },
        { id: "analgesicos-producto-8", nombre: "Paracetamol efervescente", categoria: "Analgésicos", desc: "Tabletas solubles en agua de rápida absorción para dolor de cabeza y malestar." },
        { id: "analgesicos-producto-9", nombre: "Crema para dolor muscular", categoria: "Analgésicos", desc: "Crema de aplicación externa para masajes en espalda, cuello y hombros." },
        { id: "analgesicos-producto-10", nombre: "Parches térmicos", categoria: "Analgésicos", desc: "Parches adhesivos de calor localizado para relajar músculos tensos." },
        { id: "analgesicos-producto-11", nombre: "Solución analgésica", categoria: "Analgésicos", desc: "Presentación líquida de fácil administración para molestias generales." },
        { id: "analgesicos-producto-12", nombre: "Bálsamo tópico", categoria: "Analgésicos", desc: "Ungüento calmante de uso externo para zonas cansadas o adoloridas." },

        // Jarabes
        { id: "jarabes-producto-1", nombre: "Jarabe para la tos", categoria: "Jarabes", desc: "Fórmula líquida para suavizar la garganta y calmar la tos común." },
        { id: "jarabes-producto-2", nombre: "Jarabe expectorante", categoria: "Jarabes", desc: "Ayuda a fluidificar secreciones y despejar las vías respiratorias." },
        { id: "jarabes-producto-3", nombre: "Jarabe infantil", categoria: "Jarabes", desc: "Presentación suave de sabor agradable para el cuidado respiratorio infantil." },
        { id: "jarabes-producto-4", nombre: "Jarabe para la garganta", categoria: "Jarabes", desc: "Solución reconfortante para irritación, resequedad o carraspera." },
        { id: "jarabes-producto-5", nombre: "Jarabe de miel", categoria: "Jarabes", desc: "Elaborado con miel natural para suavizar la garganta irritada." },
        { id: "jarabes-producto-6", nombre: "Jarabe sabor cereza", categoria: "Jarabes", desc: "Fórmula líquida sabor cereza para aliviar molestias de garganta." },
        { id: "jarabes-producto-7", nombre: "Jarabe herbal", categoria: "Jarabes", desc: "Combinación de extractos naturales para bienestar respiratorio." },
        { id: "jarabes-producto-8", nombre: "Jarabe nocturno", categoria: "Jarabes", desc: "Fórmula para antes de dormir que ayuda a calmar la tos." },
        { id: "jarabes-producto-9", nombre: "Jarabe para tos seca", categoria: "Jarabes", desc: "Ayuda a reducir la irritación faríngea y calmar la tos seca." },
        { id: "jarabes-producto-10", nombre: "Jarabe para tos con flema", categoria: "Jarabes", desc: "Contribuye a movilizar y expulsar la flema acumulada." },
        { id: "jarabes-producto-11", nombre: "Jarabe de propóleo", categoria: "Jarabes", desc: "Suplemento líquido con propóleo para el cuidado de la garganta." },
        { id: "jarabes-producto-12", nombre: "Jarabe de vitaminas", categoria: "Jarabes", desc: "Complejo vitamínico líquido para complementar la nutrición diaria." },

        // Soluciones líquidas
        { id: "soluciones-producto-1", nombre: "Solución salina", categoria: "Soluciones líquidas", desc: "Solución isotónica estéril para limpieza nasal, lavado ocular o heridas." },
        { id: "soluciones-producto-2", nombre: "Agua oxigenada", categoria: "Soluciones líquidas", desc: "Antiséptico de uso externo para limpiar y desinfectar heridas leves." },
        { id: "soluciones-producto-3", nombre: "Alcohol antiséptico", categoria: "Soluciones líquidas", desc: "Solución desinfectante de uso tópico para higiene de la piel intacta." },
        { id: "soluciones-producto-4", nombre: "Suero oral", categoria: "Soluciones líquidas", desc: "Solución rehidratante con electrolitos para reponer líquidos y sales." },
        { id: "soluciones-producto-5", nombre: "Antiséptico líquido", categoria: "Soluciones líquidas", desc: "Solución tópica para ayudar a prevenir infecciones en rasguños o cortes leves." },
        { id: "soluciones-producto-6", nombre: "Solución para lentes", categoria: "Soluciones líquidas", desc: "Líquido multipropósito para limpiar y conservar lentes de contacto." },
        { id: "soluciones-producto-7", nombre: "Enjuague bucal", categoria: "Soluciones líquidas", desc: "Solución refrescante para higiene oral diaria y aliento fresco." },
        { id: "soluciones-producto-8", nombre: "Gotas lubricantes", categoria: "Soluciones líquidas", desc: "Gotas oftálmicas hidratantes para resequedad o irritación ocular leve." },
        { id: "soluciones-producto-9", nombre: "Solución fisiológica", categoria: "Soluciones líquidas", desc: "Solución estéril para lavados nasales, oculares y curaciones básicas." },
        { id: "soluciones-producto-10", nombre: "Loción corporal", categoria: "Soluciones líquidas", desc: "Fórmula líquida ligera que hidrata y suaviza la piel." },
        { id: "soluciones-producto-11", nombre: "Agua destilada", categoria: "Soluciones líquidas", desc: "Agua purificada libre de sales e impurezas." },
        { id: "soluciones-producto-12", nombre: "Desinfectante líquido", categoria: "Soluciones líquidas", desc: "Solución higienizante para objetos y superficies de contacto frecuente." },

        // Productos de higiene
        { id: "higiene-producto-1", nombre: "Jabón neutro", categoria: "Productos de higiene", desc: "Jabón suave sin fragancias agresivas para todo tipo de piel." },
        { id: "higiene-producto-2", nombre: "Shampoo", categoria: "Productos de higiene", desc: "Limpieza diaria para el cuero cabelludo dejando el cabello suave." },
        { id: "higiene-producto-3", nombre: "Pasta dental", categoria: "Productos de higiene", desc: "Crema dental con flúor para proteger contra la caries y el esmalte." },
        { id: "higiene-producto-4", nombre: "Cepillo dental", categoria: "Productos de higiene", desc: "Cerdas suaves para limpiar dientes y encías sin lastimar." },
        { id: "higiene-producto-5", nombre: "Desodorante", categoria: "Productos de higiene", desc: "Protección diaria contra el mal olor con sensación de frescura." },
        { id: "higiene-producto-6", nombre: "Toallas húmedas", categoria: "Productos de higiene", desc: "Toallitas suaves y resistentes para limpieza práctica." },
        { id: "higiene-producto-7", nombre: "Gel antibacterial", categoria: "Productos de higiene", desc: "Gel higienizante para manos sin necesidad de agua ni jabón." },
        { id: "higiene-producto-8", nombre: "Crema corporal", categoria: "Productos de higiene", desc: "Crema humectante de uso diario para nutrir la piel seca." },
        { id: "higiene-producto-9", nombre: "Hilo dental", categoria: "Productos de higiene", desc: "Hilo resistente para remover restos de alimentos y placa interdental." },
        { id: "higiene-producto-10", nombre: "Enjuague bucal", categoria: "Productos de higiene", desc: "Solución de higiene oral para refrescar el aliento tras el cepillado." },
        { id: "higiene-producto-11", nombre: "Pañuelos desechables", categoria: "Productos de higiene", desc: "Pañuelos de papel suaves y absorbentes para el cuidado diario." },
        { id: "higiene-producto-12", nombre: "Protector solar", categoria: "Productos de higiene", desc: "Loción de protección UV para actividades al aire libre." },

        // Vitaminas y suplementos
        { id: "vitaminas-producto-1", nombre: "Vitamina C", categoria: "Vitaminas y suplementos", desc: "Suplemento antioxidante que apoya el sistema inmunológico." },
        { id: "vitaminas-producto-2", nombre: "Vitamina D", categoria: "Vitaminas y suplementos", desc: "Apoya la absorción de calcio y el mantenimiento de huesos y músculos." },
        { id: "vitaminas-producto-3", nombre: "Multivitamínico", categoria: "Vitaminas y suplementos", desc: "Combinación de vitaminas y minerales esenciales para el bienestar diario." },
        { id: "vitaminas-producto-4", nombre: "Complejo B", categoria: "Vitaminas y suplementos", desc: "Vitaminas del grupo B para el metabolismo energético y sistema nervioso." },
        { id: "vitaminas-producto-5", nombre: "Calcio", categoria: "Vitaminas y suplementos", desc: "Suplemento mineral para el mantenimiento óseo y dental." },
        { id: "vitaminas-producto-6", nombre: "Zinc", categoria: "Vitaminas y suplementos", desc: "Mineral esencial para defensas, piel y recuperación celular." },
        { id: "vitaminas-producto-7", nombre: "Vitamina E", categoria: "Vitaminas y suplementos", desc: "Vitamina antioxidante que ayuda a proteger las células." },
        { id: "vitaminas-producto-8", nombre: "Suplemento de hierro", categoria: "Vitaminas y suplementos", desc: "Apoya la formación normal de glóbulos rojos y hemoglobina." },
        { id: "vitaminas-producto-9", nombre: "Omega 3", categoria: "Vitaminas y suplementos", desc: "Ácidos grasos esenciales EPA y DHA para el bienestar cardiovascular." },
        { id: "vitaminas-producto-10", nombre: "Magnesio", categoria: "Vitaminas y suplementos", desc: "Mineral para el equilibrio electrolítico, relajación muscular y energía." },
        { id: "vitaminas-producto-11", nombre: "Vitamina A", categoria: "Vitaminas y suplementos", desc: "Nutriente esencial para la visión, la piel y las mucosas." },
        { id: "vitaminas-producto-12", nombre: "Electrolitos", categoria: "Vitaminas y suplementos", desc: "Sales minerales para favorecer la hidratación tras esfuerzo o calor." },

        // Primeros auxilios
        { id: "primeros-auxilios-producto-1", nombre: "Curitas", categoria: "Primeros auxilios", desc: "Bandas adhesivas individuales con almohadilla para cortes pequeños." },
        { id: "primeros-auxilios-producto-2", nombre: "Gasas estériles", categoria: "Primeros auxilios", desc: "Compresas estériles para limpiar, cubrir y proteger heridas." },
        { id: "primeros-auxilios-producto-3", nombre: "Vendas", categoria: "Primeros auxilios", desc: "Vendas elásticas flexibles para sujetar apósitos o dar soporte." },
        { id: "primeros-auxilios-producto-4", nombre: "Cinta médica", categoria: "Primeros auxilios", desc: "Cinta adhesiva hipoalergénica para fijar gasas y vendajes." },
        { id: "primeros-auxilios-producto-5", nombre: "Algodón", categoria: "Primeros auxilios", desc: "Algodón absorbente suave para limpieza y aplicación de antisépticos." },
        { id: "primeros-auxilios-producto-6", nombre: "Guantes desechables", categoria: "Primeros auxilios", desc: "Guantes de un solo uso para barrera higiénica en curaciones." },
        { id: "primeros-auxilios-producto-7", nombre: "Tijeras médicas", categoria: "Primeros auxilios", desc: "Tijeras con punta segura para cortar vendas, gasas y cinta." },
        { id: "primeros-auxilios-producto-8", nombre: "Compresas frías", categoria: "Primeros auxilios", desc: "Bolsas de frío para golpes, torceduras o inflamaciones leves." },
        { id: "primeros-auxilios-producto-9", nombre: "Apósitos", categoria: "Primeros auxilios", desc: "Apósitos estériles absorbentes para cubrir heridas medianas." },
        { id: "primeros-auxilios-producto-10", nombre: "Termómetro", categoria: "Primeros auxilios", desc: "Medición rápida y precisa de la temperatura corporal en casa." },
        { id: "primeros-auxilios-producto-11", nombre: "Cubrebocas", categoria: "Primeros auxilios", desc: "Mascarillas desechables ligeras para protección e higiene." },
        { id: "primeros-auxilios-producto-12", nombre: "Botiquín básico", categoria: "Primeros auxilios", desc: "Estuche con insumos esenciales de curación para casa o viaje." }
    ];

    function normalizarTexto(texto) {
        return texto
            .toLowerCase()
            .normalize("NFD")
            .replace(/[̀-ͯ]/g, "")
            .trim();
    }

    function crearTarjetaProducto(item) {
        const li = document.createElement("li");
        li.className = "producto";

        const enlaceImg = document.createElement("a");
        enlaceImg.href = rutaProductos + item.id + ".html";

        const img = document.createElement("img");
        img.src = prefijoRuta + "Imagenes/" + item.id + ".jpg";
        img.alt = "Imagen de " + item.nombre;

        enlaceImg.appendChild(img);

        const pNombre = document.createElement("p");
        const enlaceNombre = document.createElement("a");
        enlaceNombre.href = rutaProductos + item.id + ".html";
        enlaceNombre.textContent = item.nombre;
        enlaceNombre.style.color = "#48616b";
        enlaceNombre.style.textDecoration = "none";
        pNombre.appendChild(enlaceNombre);

        const spanCat = document.createElement("span");
        spanCat.className = "producto-categoria-tag";
        spanCat.textContent = item.categoria;

        li.appendChild(enlaceImg);
        li.appendChild(pNombre);
        li.appendChild(spanCat);
        return li;
    }

    function obtenerContenedorResultados(main) {
        let seccion = document.getElementById("resultados-busqueda");
        if (!seccion) {
            seccion = document.createElement("section");
            seccion.id = "resultados-busqueda";
            seccion.className = "seccion-busqueda";
            seccion.style.display = "none";
            main.insertBefore(seccion, main.firstChild);
        }
        return seccion;
    }

    function ejecutarBusqueda(terminoRaw, main) {
        const termino = normalizarTexto(terminoRaw);
        const seccion = obtenerContenedorResultados(main);
        const catalogoLocal = main.querySelector("ul.catalogo");

        if (!termino) {
            seccion.style.display = "none";
            seccion.innerHTML = "";
            if (catalogoLocal) {
                Array.from(catalogoLocal.children).forEach(function (li) {
                    li.style.display = "";
                });
            }
            return;
        }

        // Si estamos en una página de categoría (que ya tiene su propia lista de 12 productos), filtramos ahí mismo
        if (catalogoLocal && !window.location.pathname.endsWith("index.html") && window.location.pathname !== "/") {
            let visibles = 0;
            Array.from(catalogoLocal.children).forEach(function (li) {
                const textoItem = normalizarTexto(li.textContent || "");
                const coincide = textoItem.includes(termino);
                li.style.display = coincide ? "" : "none";
                if (coincide) visibles++;
            });

            seccion.style.display = "block";
            seccion.innerHTML = "";

            const headerDiv = document.createElement("div");
            headerDiv.className = "resultados-header";

            const h2 = document.createElement("h2");
            h2.textContent = 'Resultados para "' + terminoRaw.trim() + '" (' + visibles + ")";

            const btnLimpiar = document.createElement("button");
            btnLimpiar.type = "button";
            btnLimpiar.textContent = "Limpiar búsqueda";
            btnLimpiar.addEventListener("click", function () {
                const inputs = document.querySelectorAll('input[type="search"]');
                inputs.forEach(function (inp) { inp.value = ""; });
                ejecutarBusqueda("", main);
            });

            headerDiv.appendChild(h2);
            headerDiv.appendChild(btnLimpiar);
            seccion.appendChild(headerDiv);

            if (visibles === 0) {
                const vacio = document.createElement("p");
                vacio.className = "mensaje-vacio";
                vacio.textContent = "No se encontraron productos en esta categoría con ese término.";
                seccion.appendChild(vacio);
            }
            return;
        }

        // En index.html u otras páginas, buscamos en los 72 productos de todo el catálogo
        const coincidencias = CATALOGO_PHARMASHOP.filter(function (item) {
            const combinado = normalizarTexto(item.nombre + " " + item.categoria + " " + item.desc);
            return combinado.includes(termino);
        });

        seccion.style.display = "block";
        seccion.innerHTML = "";

        const headerDiv = document.createElement("div");
        headerDiv.className = "resultados-header";

        const h2 = document.createElement("h2");
        h2.textContent = 'Resultados de búsqueda para "' + terminoRaw.trim() + '" (' + coincidencias.length + ")";

        const btnLimpiar = document.createElement("button");
        btnLimpiar.type = "button";
        btnLimpiar.textContent = "Limpiar búsqueda";
        btnLimpiar.addEventListener("click", function () {
            const inputs = document.querySelectorAll('input[type="search"]');
            inputs.forEach(function (inp) { inp.value = ""; });
            ejecutarBusqueda("", main);
        });

        headerDiv.appendChild(h2);
        headerDiv.appendChild(btnLimpiar);
        seccion.appendChild(headerDiv);

        if (coincidencias.length === 0) {
            const vacio = document.createElement("p");
            vacio.className = "mensaje-vacio";
            vacio.textContent = "No encontramos productos que coincidan con tu búsqueda. Intenta con otro nombre o categoría.";
            seccion.appendChild(vacio);
            return;
        }

        const ul = document.createElement("ul");
        ul.className = "catalogo";
        coincidencias.forEach(function (item) {
            ul.appendChild(crearTarjetaProducto(item));
        });
        seccion.appendChild(ul);
    }

    document.addEventListener("DOMContentLoaded", function () {
        const main = document.querySelector("main");
        if (!main) return;

        const formularios = document.querySelectorAll("header form");
        formularios.forEach(function (form) {
            const input = form.querySelector('input[type="search"]');
            if (!input) return;

            form.addEventListener("submit", function (e) {
                e.preventDefault();
                ejecutarBusqueda(input.value, main);
            });

            input.addEventListener("input", function () {
                ejecutarBusqueda(input.value, main);
            });
        });

        const params = new URLSearchParams(window.location.search);
        const q = params.get("busqueda");
        if (q) {
            document.querySelectorAll('input[type="search"]').forEach(function (inp) {
                inp.value = q;
            });
            ejecutarBusqueda(q, main);
        }
    });
})();
