"use client";

import { useState } from "react";
import axios from "axios";

export default function ReportesPage() {
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [totalVentas, setTotalVentas] = useState<number | null>(null);

  const [ventasAsesor, setVentasAsesor] = useState<any[]>([]);

  const [ventasTipo, setVentasTipo] = useState<any[]>([]);

  const handleBuscarTotalVentas = async () => {
    if (!fechaInicio || !fechaFin) return;
    const res = await axios.get(
      `/api/reportes/ventas-por-fecha?inicio=${fechaInicio}&fin=${fechaFin}`
    );
    setTotalVentas(res.data.total);
  };

  const handleBuscarVentasAsesor = async () => {
    const res = await axios.get(`/api/reportes/ventas-por-asesor`);
    setVentasAsesor(res.data.data);
  };

  const handleBuscarVentasTipo = async () => {
    const res = await axios.get(`/api/reportes/ventas-por-tipo`);
    setVentasTipo(res.data.data);
  };

  return (
    <div className="max-w-5xl mx-auto p-8 space-y-10">
      {/* Reporte 1: Total de ventas por rango de fechas */}
      <section className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-bold mb-4 text-indigo-700">
          Total de ventas por rango de fechas
        </h2>
        <div className="flex flex-col md:flex-row gap-4 items-center mb-4">
          <input
            type="date"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            className="border rounded px-2 py-1"
          />
          <span className="mx-2">a</span>
          <input
            type="date"
            value={fechaFin}
            onChange={(e) => setFechaFin(e.target.value)}
            className="border rounded px-2 py-1"
          />
          <button
            onClick={handleBuscarTotalVentas}
            className="ml-4 bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Buscar
          </button>
        </div>
        {totalVentas !== null && (
          <div className="mt-2 text-lg">
            <span className="font-semibold">Total de ventas:</span> $
            {totalVentas.toFixed(2)}
          </div>
        )}
      </section>

      {/* Reporte 2: Ventas por asesor */}
      <section className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-indigo-700">
            Ventas por asesor
          </h2>
          <button
            onClick={handleBuscarVentasAsesor}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Consultar
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left py-2">Asesor</th>
              <th className="text-left py-2">Cantidad de Ventas</th>
              <th className="text-left py-2">Total Vendido</th>
            </tr>
          </thead>
          <tbody>
            {ventasAsesor.map((row, idx) => (
              <tr key={idx} className="border-t">
                <td className="py-2">{row.cli_asesor}</td>
                <td className="py-2">{row.cantidad}</td>
                <td className="py-2">${Number(row.total).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Reporte 3: Ventas por tipo de venta */}
      <section className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-indigo-700">
            Ventas por tipo de venta
          </h2>
          <button
            onClick={handleBuscarVentasTipo}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Consultar
          </button>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left py-2">Tipo de Venta</th>
              <th className="text-left py-2">Cantidad de Ventas</th>
              <th className="text-left py-2">Total Vendido</th>
            </tr>
          </thead>
          <tbody>
            {ventasTipo.map((row, idx) => (
              <tr key={idx} className="border-t">
                <td className="py-2">{row.venta_estado}</td>
                <td className="py-2">{row.cantidad}</td>
                <td className="py-2">${Number(row.total).toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
