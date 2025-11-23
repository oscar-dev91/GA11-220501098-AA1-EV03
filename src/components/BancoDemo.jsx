export default function BancoDemo() {
  return (
    <section id="bancodemo" className="py-20 max-w-5xl mx-auto">
      <h3 className="text-3xl font-bold">Caso de Estudio: BancoDemoApp</h3>

      <p className="mt-4 text-lg opacity-80">
        BancoDemoApp es una aplicación bancaria que opera en producción. Implementa transferencias,
        consignaciones, retiros y registro de auditoría en MySQL.
      </p>

      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        <div className="p-4 bg-white shadow rounded-lg">
          <p><strong>Backend:</strong> Django + DRF</p>
          <p><strong>BD:</strong> MySQL</p>
          <p><strong>Frontend:</strong> React</p>
        </div>

        <div className="p-4 bg-white shadow rounded-lg">
          <p>✔ Registro de movimientos bancarios</p>
          <p>✔ Roles: usuario y operador</p>
          <p>✔ Auditoría completa (logs de operaciones)</p>
        </div>
      </div>
    </section>
  );
}
