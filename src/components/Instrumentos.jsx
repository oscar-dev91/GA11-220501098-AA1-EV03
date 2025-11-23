export default function Instrumentos() {
    return (
        <div className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
            <main className="flex-1 px-6 lg:px-24 py-16">

                {/* Encabezado */}
                <section className="mb-16">
                    <h1 className="text-4xl font-bold mb-4 text-blue-700">
                        Instrumentos de Calidad del Software – BancoDemoApp
                    </h1>
                    <p className="text-lg leading-relaxed">
                        Este documento recoge los instrumentos diseñados y diligenciados
                        para documentar los procesos de calidad del software aplicados en el
                        proyecto <strong>BancoDemoApp</strong>. Se construyen siguiendo las buenas
                        prácticas de TSP, PSP, SCRUM y los fundamentos de calidad del software.
                    </p>
                </section>

                {/* ------------------------------------------------------------ */}
                {/* INSTRUMENTO 1 */}
                {/* ------------------------------------------------------------ */}
                <section className="mb-20">
                    <h2 className="text-3xl font-semibold mb-6 text-blue-600">
                        1. Instrumento de Planificación de Calidad (TSP)
                    </h2>

                    <p className="mb-6 leading-relaxed">
                        Este instrumento documenta la planificación general del proyecto,
                        incluyendo metas, alcance, riesgos y responsabilidades, siguiendo
                        lineamientos del Team Software Process (TSP).
                    </p>

                    <div className="overflow-x-auto bg-white shadow rounded-lg p-6">
                        <table className="table-auto w-full border-collapse">
                            <thead>
                                <tr className="bg-blue-100">
                                    <th className="border px-4 py-2 text-left">Elemento</th>
                                    <th className="border px-4 py-2 text-left">Descripción</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border px-4 py-2 font-medium">Nombre del Proyecto</td>
                                    <td className="border px-4 py-2">BancoDemoApp</td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2 font-medium">Objetivo de Calidad</td>
                                    <td className="border px-4 py-2">
                                        Garantizar que el sistema bancario simulado opere con alta
                                        confiabilidad, trazabilidad completa y mínima tasa de errores.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2 font-medium">Metas del Equipo</td>
                                    <td className="border px-4 py-2">
                                        - Reducir defectos en producción<br />
                                        - Aumentar cobertura de pruebas<br />
                                        - Documentar todo el proceso de desarrollo
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2 font-medium">Riesgos Identificados</td>
                                    <td className="border px-4 py-2">
                                        - Fallas de comunicación entre servicios<br />
                                        - Errores en transacciones bancarias<br />
                                        - Ausencia de registros completos en auditoría
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* ------------------------------------------------------------ */}
                {/* INSTRUMENTO 2 */}
                {/* ------------------------------------------------------------ */}
                <section className="mb-20">
                    <h2 className="text-3xl font-semibold mb-6 text-blue-600">
                        2. Registro del Proceso Personal de Software (PSP)
                    </h2>

                    <p className="mb-6 leading-relaxed">
                        El PSP permite registrar cómo el desarrollador gestiona su tiempo,
                        errores encontrados y actividades realizadas.
                    </p>

                    <div className="overflow-x-auto bg-white shadow rounded-lg p-6">
                        <table className="table-auto w-full border-collapse">
                            <thead>
                                <tr className="bg-blue-100">
                                    <th className="border px-4 py-2">Actividad</th>
                                    <th className="border px-4 py-2">Tiempo (min)</th>
                                    <th className="border px-4 py-2">Errores encontrados</th>
                                    <th className="border px-4 py-2">Descripción</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border px-4 py-2">Diseño Backend</td>
                                    <td className="border px-4 py-2">180</td>
                                    <td className="border px-4 py-2">3</td>
                                    <td className="border px-4 py-2">
                                        Problemas con serializadores y validaciones en Django.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2">Frontend React</td>
                                    <td className="border px-4 py-2">240</td>
                                    <td className="border px-4 py-2">2</td>
                                    <td className="border px-4 py-2">
                                        Error al manejar estados en transferencias.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2">Integración</td>
                                    <td className="border px-4 py-2">120</td>
                                    <td className="border px-4 py-2">1</td>
                                    <td className="border px-4 py-2">
                                        Fallo en endpoint de movimientos bancarios.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* ------------------------------------------------------------ */}
                {/* INSTRUMENTO 3 */}
                {/* ------------------------------------------------------------ */}
                <section className="mb-20">
                    <h2 className="text-3xl font-semibold mb-6 text-blue-600">
                        3. Checklist de Buenas Prácticas de Calidad
                    </h2>

                    <p className="mb-6 leading-relaxed">
                        Esta lista de verificación reúne las buenas prácticas aplicadas durante
                        el desarrollo de BancoDemoApp.
                    </p>

                    <div className="overflow-x-auto bg-white shadow rounded-lg p-6">
                        <table className="table-auto w-full border-collapse">
                            <thead>
                                <tr className="bg-blue-100">
                                    <th className="border px-4 py-2">Indicador</th>
                                    <th className="border px-4 py-2">Sí</th>
                                    <th className="border px-4 py-2">No</th>
                                    <th className="border px-4 py-2">Observaciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="border px-4 py-2">
                                        Diseño de instrumentos de calidad
                                    </td>
                                    <td className="border px-4 py-2 text-center">✔</td>
                                    <td className="border px-4 py-2 text-center"></td>
                                    <td className="border px-4 py-2">
                                        Instrumentos creados y aplicados.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2">
                                        Selección de buenas prácticas
                                    </td>
                                    <td className="border px-4 py-2 text-center">✔</td>
                                    <td className="border px-4 py-2"></td>
                                    <td className="border px-4 py-2">
                                        Basadas en PSP, TSP y SCRUM.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2">
                                        Aplicación del proceso personal (PSP)
                                    </td>
                                    <td className="border px-4 py-2 text-center">✔</td>
                                    <td className="border px-4 py-2"></td>
                                    <td className="border px-4 py-2">
                                        Se documentó tiempo, errores y actividades.
                                    </td>
                                </tr>
                                <tr>
                                    <td className="border px-4 py-2">
                                        Documentación completa del proceso de calidad
                                    </td>
                                    <td className="border px-4 py-2 text-center">✔</td>
                                    <td className="border px-4 py-2"></td>
                                    <td className="border px-4 py-2">
                                        Documentación técnica y de procesos completada.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

            </main>
        </div>
    );
}
