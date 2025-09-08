"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import { ISales } from "@/libs/interfaces/sales";

const initialSale = {
  cli_id: "",
  cli_nombre: "",
  cli_fec_nac: "",
  cli_asesor: "",
  inv_code: "",
  inv_precio: "",
  inv_descuento: "",
  inv_desc_extra: "",
  inv_promo_desc: "",
  inv_total: "",
  venta_estado: "",
  date: "",
};

export default function ViewSaleReport() {
  const [sale, setSale] = useState<any>(initialSale);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const params = useParams();
  const saleId = params.id;

  useEffect(() => {
    if (saleId) {
      axios
        .get(`/api/sales/${saleId}`)
        .then((res) => {
          const data: ISales = res.data.data;
          setSale({
            cli_id: data.cli_id,
            cli_nombre: data.cli_nombre,
            cli_fec_nac: data.cli_fec_nac
              ? new Date(data.cli_fec_nac).toLocaleDateString()
              : "",
            cli_asesor: data.cli_asesor,
            inv_code: data.inv_code,
            inv_precio: data.inv_precio,
            inv_descuento: data.inv_descuento,
            inv_desc_extra: data.inv_desc_extra,
            inv_promo_desc: data.inv_promo_desc,
            inv_total: data.inv_total,
            venta_estado: data.venta_estado,
            date: data.date ? new Date(data.date).toLocaleDateString() : "",
          });
        })
        .catch(() => setError("No se pudo cargar la venta"))
        .finally(() => setLoading(false));
    }
  }, [saleId]);

  if (loading) return <div className="text-center py-10">Cargando...</div>;
  if (error)
    return <div className="text-center text-red-500 py-10">{error}</div>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <div className="bg-white shadow-lg rounded-lg p-8">
        <h1 className="text-3xl font-bold mb-6 text-center text-indigo-700">
          Detalle de la Venta
        </h1>
        <div className="grid grid-cols-1 gap-4">
          <div>
            <span className="font-semibold text-gray-700">ID Cliente:</span>
            <span className="ml-2 text-gray-900">{sale.cli_id}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">
              Nombre del Cliente:
            </span>
            <span className="ml-2 text-gray-900">{sale.cli_nombre}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">
              Fecha de Nacimiento:
            </span>
            <span className="ml-2 text-gray-900">{sale.cli_fec_nac}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Asesor:</span>
            <span className="ml-2 text-gray-900">{sale.cli_asesor}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">
              Código Inventario:
            </span>
            <span className="ml-2 text-gray-900">{sale.inv_code}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Precio:</span>
            <span className="ml-2 text-gray-900">
              ${Number(sale.inv_precio).toFixed(2)}
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Descuento:</span>
            <span className="ml-2 text-gray-900">
              {Number(sale.inv_descuento) * 100}%
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">
              Descuento Extra:
            </span>
            <span className="ml-2 text-gray-900">
              {Number(sale.inv_desc_extra) * 100}%
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Promo Desc:</span>
            <span className="ml-2 text-gray-900">
              {Number(sale.inv_promo_desc) * 100}%
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Total:</span>
            <span className="ml-2 text-gray-900 font-bold">
              ${Number(sale.inv_total).toFixed(2)}
            </span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Estado:</span>
            <span className="ml-2 text-gray-900">{sale.venta_estado}</span>
          </div>
          <div>
            <span className="font-semibold text-gray-700">Fecha de Venta:</span>
            <span className="ml-2 text-gray-900">{sale.date}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
