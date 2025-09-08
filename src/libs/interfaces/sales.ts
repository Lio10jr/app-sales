import { StatusSales } from "../enums"

export interface ISales {
    id: number,
    cli_nombre: string,
    cli_id: string,
    cli_fec_nac: Date,
    cli_asesor: string,
    inv_code: string,
    inv_precio: number,
    inv_descuento: number,
    inv_desc_extra: number,
    inv_promo_desc: number,
    inv_total: number,
    venta_estado: StatusSales,
    deleted: boolean,
    date: Date,
    created_at: Date,
    updated_at: Date
}