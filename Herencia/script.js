const claseSelect = document.getElementById("clase");
const formulario = document.getElementById("formulario");
const crearBtn = document.getElementById("crear");
const limpiarBtn = document.getElementById("limpiar");
const resultado = document.getElementById("resultado");

const campos = {
  Estudiante: ["nombre", "edad", "carrera"],
  Perro: ["nombre", "raza"],
  Auto: ["marca", "modelo", "tipo"],
  Libro: ["nombre", "precio", "autor"],
  Lavadora: ["marca", "potencia", "carga"]
};

claseSelect.addEventListener("change", () => {
  const tipo = claseSelect.value;
  formulario.innerHTML = "";
  if (tipo && campos[tipo]) {
    campos[tipo].forEach(campo => {
      const div = document.createElement("div");
      div.className = "row";
      div.innerHTML = `
        <label>${campo.charAt(0).toUpperCase() + campo.slice(1)}:</label>
        <input type="text" name="${campo}" required>
      `;
      formulario.appendChild(div);
    });
  }
});

crearBtn.addEventListener("click", e => {
  e.preventDefault();
  const tipo = claseSelect.value;
  if (!tipo) {
    alert("Selecciona una clase primero.");
    return;
  }

  const valores = {};
  campos[tipo].forEach(campo => {
    const input = formulario.querySelector(`[name='${campo}']`);
    valores[campo] = input.value;
  });

  let objeto;
  switch (tipo) {
    case "Estudiante":
      objeto = new Estudiante(valores.nombre, valores.edad, valores.carrera);
      mostrarResultado(tipo, objeto.estudiar());
      break;
    case "Perro":
      objeto = new Perro(valores.nombre, valores.raza);
      mostrarResultado(tipo, objeto.ladrar());
      break;
    case "Auto":
      objeto = new Auto(valores.marca, valores.modelo, valores.tipo);
      mostrarResultado(tipo, objeto.conducir());
      break;
    case "Libro":
      objeto = new Libro(valores.nombre, valores.precio, valores.autor);
      mostrarResultado(tipo, objeto.descripcion());
      break;
    case "Lavadora":
      objeto = new Lavadora(valores.marca, valores.potencia, valores.carga);
      mostrarResultado(tipo, objeto.lavar());
      break;
  }
});

function mostrarResultado(tipo, texto) {
  const div = document.createElement("div");
  div.classList.add("result");
  div.innerHTML = `<h3>${tipo}</h3><p>${texto}</p>`;
  resultado.appendChild(div);
}

limpiarBtn.addEventListener("click", () => {
  resultado.innerHTML = "";
});lk