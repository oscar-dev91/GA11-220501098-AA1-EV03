export default function Auditoria() {
  return (
    <section id="auditoria" className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold">Aseguramiento y Auditoría</h3>

        <p className="mt-4 text-lg opacity-80">
          En BancoDemoApp se emplean instrumentos de auditoría para garantizar la trazabilidad,
          integridad y calidad del software:
        </p>

        <ul className="mt-6 list-disc ml-6 text-lg">
          <li>Registro de logs por operación</li>
          <li>Matriz de riesgos y controles</li>
          <li>Cumplimiento de criterios PSP</li>
          <li>Verificación y validación continua</li>
        </ul>
      </div>
    </section>
  );
}
