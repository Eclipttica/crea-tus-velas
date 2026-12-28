// SOLO PARA DEMOSTRACIONES. Se carga únicamente al abrir la página con ?demo al final del enlace.
// Personas inventadas: por eso cada notificación lleva el rótulo "Ejemplo". Las ventas reales van en config.js.
{
  const hace = min => new Date(Date.now() - min*60000).toISOString();
  CONFIG.ventas = [
    { nombre: "Valentina Cruz", ciudad: "Cali", fecha: hace(4) },
    { nombre: "Mónica Herrera", ciudad: "Santiago", fecha: hace(31) },
    { nombre: "Silvia Navarro", ciudad: "Ambato", fecha: hace(58) },
    { nombre: "Patricia León", ciudad: "Panamá", fecha: hace(240) }
  ];
  CONFIG.hotmartUrl = "";
  const rotulo = Object.assign(document.createElement("small"), { textContent: "Ejemplo de demostración" });
  rotulo.style.cssText = "display:block;font-size:12px;font-weight:700;line-height:1.3;margin-bottom:2px";
  document.querySelector("#toast [role=status]").prepend(rotulo);
}
