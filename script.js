function updateDateTime() {
    const now = new Date();

    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };

    document.getElementById("date").textContent =
        "Fecha: " + now.toLocaleDateString("es-ES", options);

    document.getElementById("time").textContent =
        "Hora: " + now.toLocaleTimeString("es-ES");

    // Modo oscuro automático
    const hour = now.getHours();
    if (hour >= 19 || hour <= 6) {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
}

function updateCountdown() {
    const launchDate = new Date("2026-12-31T00:00:00").getTime();
    const now = new Date().getTime();
    const distance = launchDate - now;

    if (distance < 0) {
        document.getElementById("countdown").textContent = "¡Ya estamos en línea!";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / 1000 / 60) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    document.getElementById("countdown").textContent =
        `${days}d ${hours}h ${minutes}m ${seconds}s`;
}

setInterval(updateDateTime, 1000);
setInterval(updateCountdown, 1000);

updateDateTime();
updateCountdown();