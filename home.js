window.onload = () => {
  let usuarioActivo = localStorage.getItem("usuarioActivo");
  if (!usuarioActivo) {
    window.location.href = "index.html";
  } else {
    document.getElementById("bienvenida").innerText = "Bienvenido, " + usuarioActivo + " 🎉";
  }
};

function masInfo(producto) {
  document.getElementById("resultado").innerText =
    "Has solicitado más información sobre: " + producto + ".\n" +
    "👉 Lucerant Security es un antivirus avanzado que protege tu sistema en tiempo real, " +
    "incluye firewall inteligente y defensa contra malware, ransomware y phishing.";
}

function cerrarSesion() {
  localStorage.removeItem("usuarioActivo");
  window.location.href = "index.html";
}

// Descargar producto
function descargarProducto() {
  const link = document.createElement("a");
  link.href = "ls.exe"; // el archivo debe estar en la misma carpeta que home.html
  link.download = "ls.exe";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}