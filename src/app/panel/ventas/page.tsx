'use client';

import { ISales } from '@/libs/interfaces/sales';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { IUser } from '@/libs/interfaces';
import Link from 'next/link';

export default function VentasPage() {
  const [sales, setSales] = useState<ISales[]>([]);
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    axios.get('/api/sales')
      .then(res => setSales(res.data.data))
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    axios.get('/api/auth')
      .then(res => setUser(res.data.user))
      .catch(() => setUser(null));
  }, []);

  const fetchSales = () => {
    setLoading(true);
    axios.get('/api/sales')
      .then(res => setSales(res.data.data))
      .catch(e => console.error(e))
      .finally(() => setLoading(false));
  };
  
  const handleApprove =  async (id: number) => {
    if (!window.confirm("¿Seguro que deseas aprobar esta venta?")) return;
    try {
      await axios.put(`/api/sales/${id}`, {
        venta_estado: "Aprobada",
      });
      fetchSales();
    } catch (e) {
      alert("No se pudo aprobar la venta.");
    }
  }

    const handleDeny =  async (id: number) => {
    if (!window.confirm("¿Seguro que deseas anular esta venta?")) return;
    try {
      await axios.put(`/api/sales/${id}`, {
        venta_estado: "Anulada",
      });
      fetchSales();
    } catch (e) {
      alert("No se pudo anular la venta.");
    }
  }

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Seguro que deseas eliminar esta venta?")) return;
    try {
      await axios.delete(`/api/sales/${id}`);
      fetchSales();
    } catch (e) {
      alert("No se pudo eliminar la venta.");
    }
  };

  const formatDate = (date: any) => {
    return new Date(date).toLocaleDateString('es-EC');
  };

  const formatCurrency = (value: number) => {
    return value.toLocaleString('es-EC', { style: 'currency', currency: 'USD' });
  };

  if (loading) return <p>Cargando...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Ventas</h1>
        <button
          disabled={user?.role !== "asesor"}
          onClick={() => router.push('/panel/ventas/create')}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nueva Venta
        </button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cliente</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Asesor</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inv. Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inv. Precio</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Inv. Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sales.map((sale) => (
              <tr key={sale.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                  <Link href={`/panel/ventas/${sale.id}`} className='text-blue-500 underline'>
                  {sale.cli_nombre}
                  </Link>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{sale.cli_asesor}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{sale.inv_code}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatCurrency(Number(sale.inv_precio))}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatCurrency(Number(sale.inv_total))}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    sale.venta_estado === 'Ingresada' ? 'bg-amber-300 text-black' :
                    sale.venta_estado === 'Aprobada' ? 'bg-green-400 text-white' :
                    'bg-red-400 text-white'
                  }`}>
                    {sale.venta_estado}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{formatDate(sale.date)}</td>
                <td className="py-4 grid grid-cols-2 grid-rows-2 gap-2 text-sm space-x-2">
                  <button
                    disabled={user?.role !== "supervisor"}
                    onClick={() => router.push(`/panel/ventas/edit?id=${sale.id}`)}
                    className="text-xs text-blue-600 hover:text-blue-900"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(sale.id)}
                    disabled={user?.role !== "admin"}
                    className="text-xs text-red-600 hover:text-red-900"
                  >
                    Eliminar
                  </button>
                  <button
                    disabled={user?.role !== "supervisor" || sale.venta_estado !== 'Ingresada'}
                    onClick={() => handleApprove(sale.id)}
                    className="text-xs text-green-600 hover:text-blue-900"
                  >
                    Aprobar
                  </button>
                  <button
                    disabled={user?.role !== "supervisor" || sale.venta_estado !== 'Ingresada'}
                    onClick={() => handleDeny(sale.id)}
                    className="text-xs text-amber-600 hover:text-blue-900"
                  >
                    Anular
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}