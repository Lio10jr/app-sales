"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import { ISales } from "@/libs/interfaces/sales";

const initialSale = {
  cli_id: "",
  cli_nombre: "",
  cli_fec_nac: "",
  inv_code: "",
  inv_precio: "",
  inv_descuento: "",
  inv_desc_extra: "",
  inv_promo_desc: "",
  inv_total: "",
  date: "",
};

function calculateTotal(
  precio: number,
  descuento: number,
  descExtra: number,
  promoDesc: number
) {
  const totalDescuento = descuento + descExtra + promoDesc;
  const total = precio - precio * totalDescuento;
  return total >= 0 ? total : 0;
}

export default function EditSaleForm() {
  const [sale, setSale] = useState(initialSale);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const saleId = searchParams.get("id");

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
              ? new Date(data.cli_fec_nac).toISOString().split("T")[0]
              : "",
            inv_code: data.inv_code,
            inv_precio: data.inv_precio.toString(),
            inv_descuento: data.inv_descuento.toString(),
            inv_desc_extra: data.inv_desc_extra.toString(),
            inv_promo_desc: data.inv_promo_desc.toString(),
            inv_total: data.inv_total.toString(),
            date: data.date
              ? new Date(data.date).toISOString().split("T")[0]
              : "",
          });
        })
        .catch(() => setError("No se pudo cargar la venta"));
    }
  }, [saleId]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    let newSale = { ...sale, [name]: value };

    if (
      [
        "inv_precio",
        "inv_descuento",
        "inv_desc_extra",
        "inv_promo_desc",
      ].includes(name)
    ) {
      const precio =
        parseFloat(name === "inv_precio" ? value : newSale.inv_precio) || 0;
      const descuento =
        parseFloat(name === "inv_descuento" ? value : newSale.inv_descuento) ||
        0;
      const descExtra =
        parseFloat(
          name === "inv_desc_extra" ? value : newSale.inv_desc_extra
        ) || 0;
      const promoDesc =
        parseFloat(
          name === "inv_promo_desc" ? value : newSale.inv_promo_desc
        ) || 0;
      newSale.inv_total = calculateTotal(
        precio,
        descuento,
        descExtra,
        promoDesc
      ).toFixed(2);
    }

    setSale(newSale);
  };

  const createLocalDate = (dateString: string): Date => {
    const [year, month, day] = dateString.split("-");
    return new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    try {
      await axios.put(`/api/sales/${saleId}`, {
        ...sale,
        cli_id: sale.cli_id,
        cli_fec_nac: createLocalDate(sale.cli_fec_nac),
        inv_precio: Number(sale.inv_precio),
        inv_descuento: Number(sale.inv_descuento),
        inv_desc_extra: Number(sale.inv_desc_extra),
        inv_promo_desc: Number(sale.inv_promo_desc),
        inv_total: Number(sale.inv_total),
        date: createLocalDate(sale.date),
      });
      router.push("/panel/ventas");
    } catch (err: any) {
      setError(err?.response?.data?.message || "Error al editar la venta");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-lg mx-auto flex flex-col items-center text-sm text-slate-800"
    >
      <h1 className="text-4xl font-bold py-4 text-center">Editar Venta</h1>
      <div className="w-full px-4">
        <label className="font-medium">Cliente ID</label>
        <input
          type="text"
          name="cli_id"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          placeholder="ID del cliente"
          value={sale.cli_id}
          onChange={handleChange}
          required
        />

        <label className="font-medium">Nombre del Cliente</label>
        <input
          type="text"
          name="cli_nombre"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          placeholder="Nombre del cliente"
          value={sale.cli_nombre}
          onChange={handleChange}
          required
        />

        <label className="font-medium">Fecha de Nacimiento</label>
        <input
          type="date"
          name="cli_fec_nac"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          value={sale.cli_fec_nac}
          onChange={handleChange}
        />

        <label className="font-medium">Código Inventario</label>
        <input
          type="text"
          name="inv_code"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4 bg-gray-100"
          value={sale.inv_code}
          readOnly
          required
        />

        <label className="font-medium">Precio</label>
        <input
          type="number"
          name="inv_precio"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          placeholder="Precio"
          value={sale.inv_precio}
          onChange={handleChange}
          required
        />

        <label className="font-medium">Descuento (%)</label>
        <input
          type="number"
          name="inv_descuento"
          step="0.01"
          min="0"
          max="1"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          placeholder="Ej: 0.1 para 10%"
          value={sale.inv_descuento}
          onChange={handleChange}
          required
        />

        <label className="font-medium">Descuento Extra (%)</label>
        <input
          type="number"
          name="inv_desc_extra"
          step="0.01"
          min="0"
          max="1"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          placeholder="Ej: 0.05 para 5%"
          value={sale.inv_desc_extra}
          onChange={handleChange}
          required
        />

        <label className="font-medium">Promo Desc (%)</label>
        <input
          type="number"
          name="inv_promo_desc"
          step="0.01"
          min="0"
          max="1"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          placeholder="Ej: 0.03 para 3%"
          value={sale.inv_promo_desc}
          onChange={handleChange}
          required
        />

        <label className="font-medium">Total</label>
        <input
          type="number"
          name="inv_total"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4 bg-gray-100"
          value={sale.inv_total}
          readOnly
          required
        />

        <label className="font-medium">Fecha</label>
        <input
          type="date"
          name="date"
          className="h-10 px-2 w-full outline-none border border-slate-300 rounded mb-4"
          value={sale.date}
          onChange={handleChange}
          required
        />

        {error && (
          <div className="text-red-500 px-4 rounded mb-4 w-full">{error}</div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="flex items-center justify-center gap-1 mt-5 bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 w-full rounded-full transition"
        >
          {isLoading ? "Guardando..." : "Actualizar Venta"}
        </button>
      </div>
    </form>
  );
}
