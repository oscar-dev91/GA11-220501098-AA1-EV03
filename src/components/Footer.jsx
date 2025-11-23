import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-12 border-t pt-6 pb-10 bg-white">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-600">
          © {year} · Proyecto Buenas Prácticas · Calidad de Software
        </div>

        <nav aria-label="Enlaces del pie" className="flex items-center gap-4">
          <a
            href="#instrumentos"
            className="text-sm hover:underline text-slate-600"
          >
            Instrumentos
          </a>
          <a
            href="#practicas"
            className="text-sm hover:underline text-slate-600"
          >
            Prácticas
          </a>
          <a
            href="#bancodemo"
            className="text-sm hover:underline text-slate-600"
          >
            BancoDemo
          </a>
          <a
            href="https://oscarpalomino.dev/bancodemo/"
            className="text-sm hover:underline text-slate-600"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver demo
          </a>
        </nav>
      </div>
    </footer>
  );
}
