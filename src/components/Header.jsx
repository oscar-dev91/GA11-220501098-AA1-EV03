export default function Header() {
  return (
    <header className="py-6 max-w-6xl mx-auto flex justify-between items-center">
      <h1 className="text-xl font-bold">Calidad de Software</h1>

      <nav className="flex gap-6 text-sm">
        <a href="#instrumentos">Instrumentos</a>
        <a href="#practicas">Prácticas</a>
        <a href="#psp">Proceso Personal</a>
        <a href="#bancodemo">BancoDemo</a>
        <a href="#auditoria">Aseguramiento</a>
      </nav>
    </header>
  );
}
