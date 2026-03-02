import React, { useState } from 'react';

export default function App() {
  // Datos extraídos de la tabla de la imagen
  const data = [
    {
      resolution: '512px (Pequeña)',
      flash: 0.0448,
      pro: null, // "No especificado" en la tabla
      diff: 'Solo disponible en Flash'
    },
    {
      resolution: '1K (1024x1024)',
      flash: 0.067,
      pro: 0.134,
      diff: 'Flash es un 50% más barato'
    },
    {
      resolution: '2K (2048x2048)',
      flash: 0.101,
      pro: 0.134,
      diff: 'Flash genera mayor resolución por menor precio'
    },
    {
      resolution: '4K (4096x4096)',
      flash: 0.151,
      pro: 0.240,
      diff: 'Flash es más barato y ofrece más resolución'
    },
  ];

  // Valor máximo para el eje Y (con un pequeño margen superior)
  const maxValue = 0.25;
  const yAxisSteps = [0.25, 0.20, 0.15, 0.10, 0.05, 0];

  const [hoveredData, setHoveredData] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center py-10 px-4 font-sans text-slate-800">

      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl overflow-hidden p-6 md:p-10 border border-slate-100">

        {/* Encabezado */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">
            Comparativa de Precios de Generación de Imágenes
          </h1>
          <p className="text-slate-500">
            Costo por imagen (estimado basado en tarifa por 1M de tokens) en USD
          </p>
        </div>

        {/* Leyenda */}
        <div className="flex flex-wrap items-center justify-center md:justify-end gap-6 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-blue-500 shadow-sm"></div>
            <span className="text-sm font-medium">Gemini 3.1 Flash ($60/1M)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-purple-600 shadow-sm"></div>
            <span className="text-sm font-medium">Gemini 3 Pro ($120/1M)</span>
          </div>
        </div>

        {/* Contenedor de la gráfica */}
        <div className="relative h-80 md:h-[400px] w-full mt-10">

          {/* Eje Y y Líneas de la cuadrícula */}
          <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
            {yAxisSteps.map((step, index) => (
              <div key={index} className="flex items-center w-full relative">
                <span className="absolute -left-10 md:-left-14 w-10 text-right text-xs md:text-sm text-slate-400 font-medium">
                  ${step.toFixed(2)}
                </span>
                <div className="w-full border-t border-slate-200 border-dashed ml-2 md:ml-0 h-0"></div>
              </div>
            ))}
          </div>

          {/* Barras */}
          <div className="absolute inset-0 ml-4 md:ml-0 flex justify-around items-end pt-5 h-full">
            {data.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-end h-full w-1/4 group relative"
                onMouseEnter={() => setHoveredData(item)}
                onMouseLeave={() => setHoveredData(null)}
              >

                {/* Grupo de barras */}
                <div className="flex items-end gap-1 md:gap-3 w-full justify-center h-full relative z-10 pb-[1px]">

                  {/* Barra Flash */}
                  <div className="relative flex flex-col justify-end items-center group/bar cursor-pointer" style={{ height: '100%' }}>
                    <div
                      className="w-8 md:w-16 bg-blue-500 rounded-t-md transition-all duration-300 shadow-sm hover:brightness-110 hover:shadow-md"
                      style={{ height: `${(item.flash / maxValue) * 100}%` }}
                    ></div>
                    {/* Etiqueta de valor sobre la barra */}
                    <span className="absolute -top-6 text-xs md:text-sm font-semibold text-blue-700 whitespace-nowrap opacity-0 md:opacity-100 group-hover/bar:opacity-100 transition-opacity">
                      ${item.flash.toFixed(3)}
                    </span>
                  </div>

                  {/* Barra Pro */}
                  <div className="relative flex flex-col justify-end items-center group/bar cursor-pointer" style={{ height: '100%' }}>
                    {item.pro !== null ? (
                      <>
                        <div
                          className="w-8 md:w-16 bg-purple-600 rounded-t-md transition-all duration-300 shadow-sm hover:brightness-110 hover:shadow-md"
                          style={{ height: `${(item.pro / maxValue) * 100}%` }}
                        ></div>
                        <span className="absolute -top-6 text-xs md:text-sm font-semibold text-purple-700 whitespace-nowrap opacity-0 md:opacity-100 group-hover/bar:opacity-100 transition-opacity">
                          ${item.pro.toFixed(3)}
                        </span>
                      </>
                    ) : (
                      <div className="w-8 md:w-16 flex items-end justify-center h-10">
                        <span className="text-xs text-slate-400 font-medium rotate-[-45deg] md:rotate-0 mb-4 whitespace-nowrap">N/A</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Eje X Etiquetas */}
                <div className="absolute -bottom-10 text-center w-full">
                  <span className="text-xs md:text-sm font-semibold text-slate-600">
                    {item.resolution.split(' ')[0]} {/* Muestra solo 512px, 1K, etc */}
                  </span>
                  <span className="hidden md:block text-[10px] text-slate-400">
                    {item.resolution.substring(item.resolution.indexOf(' ') + 1)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Panel de detalles interactivo (Visible al pasar el mouse) */}
        <div className="mt-16 bg-slate-50 border border-slate-200 rounded-xl p-4 min-h-[100px] flex items-center justify-center transition-all duration-300">
          {hoveredData ? (
            <div className="text-center w-full animate-fade-in">
              <h3 className="text-lg font-bold text-slate-800 mb-2">{hoveredData.resolution}</h3>
              <div className="flex justify-center gap-6 text-sm mb-2">
                <span className="text-blue-600 font-semibold">Flash: ${hoveredData.flash}</span>
                <span className="text-purple-600 font-semibold">
                  Pro: {hoveredData.pro !== null ? `$${hoveredData.pro}` : 'No especificado'}
                </span>
              </div>
              <p className="text-slate-600 italic">"{hoveredData.diff}"</p>
            </div>
          ) : (
            <div className="text-slate-400 text-sm italic text-center">
              Pasa el cursor sobre las barras para ver más detalles y conclusiones.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
