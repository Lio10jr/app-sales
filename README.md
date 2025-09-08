# Grupo Ancon Inmobiliario
## Reto Técnico - Módulo de Ventas (Next.js + TypeScript + MySQL + Tailwind CSS)

Bienvenido 👋  
Este es el reto técnico para evaluar tus habilidades como **Desarrollador Web** con las tecnologías:

- **Next.js** (App Router + Pages Router)  
- **TypeScript**  
- **Node.js 20.x.x**  
- **MySQL**  
- **Tailwind CSS**

---

## 📌 Enunciado

Tu tarea es desarrollar un **módulo de ventas** con un **CRUD completo**.  
Al completar el reto, subir el codigo a un repositorio publico de su perfil en Github y enviar el enlace por whatsapp.
Y, posteriormente se agendará una reunion para revisar lo realizado

El sistema debe permitir:

1. **Gestionar ventas**  
   - Crear una nueva venta (role: asesor) 
   - Editar una venta existente (role: supervisor) y aprobar la venta 
   - Eliminar una venta (soft delete) (role: admin)  
   - Listar todas las ventas.

2. **Generar pequeños reportes**  
   - Total de ventas realizadas por rango de fechas.  
   - Ventas por asesor 
   - Ventas por tipo de venta.  

3. **Interfaz de usuario**  
   - Vista simple pero clara y usable.  
   - Formularios para ingresar y editar ventas.  
   - Tablas o tarjetas para visualizar datos.  

---
**Modelos**
**Venta**
  - id INTEGER
  - cli_nombre VARCHAR()
  - cli_id VARCHAR()
  - cli_fec_nac DATE
  - cli_asesor VARCHAR()
  - inv_code VARCHAR() -- Aleatorio F-M1-001 .... F-M1-999
  - inv_precio DOUBLE
  - inv_descuento DOUBLE
  - inv_desc_extra DOUBLE
  - inv_promo_desc DOUBLE
  - inv_total DOUBLE
  - venta_estado VARCHAR() "Ingresada" "Aprobada" "Anulada"
  - deleted BOOLEAN
  - date DATE
  - created_at DATETIME
  - updated_at DATETIME

**User**
  - id INTEGER
  - user_name VARCHAR()
  - user_username VARCHAR()
  - user_role VARCHAR() -- "asesor" "supervisor" "admin"
  - user_email VARCHAR()
---



## 🛠️ Requisitos técnicos

- API desarrollada en **Next.js v14.0.3** pages router - api routes, (conocimiento en app router es un plus).  
- Conexión a **MySQL** (usa una tabla `ventas`, no hay restriccion de añadir mas tablas segun caracteristicas adicionales).  
- Tipado estricto con **TypeScript**.  
- Estilos con **Tailwind CSS**.  
- Código organizado y buenas prácticas.
- Definir flujo del proceso
- Plus: despliegue en Vercel, conexion BBDD remota
- Plus: segun tu criterio, añadir funcionalidades que potencien el modulo



---