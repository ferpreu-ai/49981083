// Datos de ejemplo para el Panel de investigación.
// Cada registro representa la participación de una persona en un estudio,
// con su fecha de registro y el grupo de pertenencia asignado.
// Fecha ISO (AAAA-MM-DD) de hace n días, para que el ejemplo siempre sea reciente.
function hace(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mm}-${dd}`;
}

const REGISTROS = [
  { id: 1, participante: "María González", grupo: "Grupo A - Control", fecha: hace(2), estudio: "Encuesta de hábitos de consumo" },
  { id: 2, participante: "Carlos Ibáñez", grupo: "Grupo B - Tratamiento", fecha: hace(3), estudio: "Estudio de usabilidad" },
  { id: 3, participante: "Lucía Fernández", grupo: "Grupo A - Control", fecha: hace(0), estudio: "Encuesta de hábitos de consumo" },
  { id: 4, participante: "Javier Ortiz", grupo: "Grupo C - Piloto", fecha: hace(7), estudio: "Test de producto v2" },
  { id: 5, participante: "Sofía Ramírez", grupo: "Grupo B - Tratamiento", fecha: hace(1), estudio: "Estudio de usabilidad" },
  { id: 6, participante: "Diego Morales", grupo: "Grupo A - Control", fecha: hace(12), estudio: "Encuesta de hábitos de consumo" },
  { id: 7, participante: "Valentina Ríos", grupo: "Grupo C - Piloto", fecha: hace(0), estudio: "Test de producto v2" },
  { id: 8, participante: "Martín Suárez", grupo: "Grupo B - Tratamiento", fecha: hace(17), estudio: "Estudio de usabilidad" },
  { id: 9, participante: "Camila Torres", grupo: "Grupo D - Seguimiento", fecha: hace(4), estudio: "Encuesta de satisfacción" },
  { id: 10, participante: "Nicolás Herrera", grupo: "Grupo A - Control", fecha: hace(5), estudio: "Encuesta de hábitos de consumo" },
  { id: 11, participante: "Agustina Paz", grupo: "Grupo D - Seguimiento", fecha: hace(1), estudio: "Encuesta de satisfacción" },
  { id: 12, participante: "Tomás Aguirre", grupo: "Grupo C - Piloto", fecha: hace(23), estudio: "Test de producto v2" },
];
