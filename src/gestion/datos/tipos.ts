/** Las fechas van como AAAA-MM-DD. */
export type Foto = { id: string; nombre: string; url: string };
export type Actividad = { id: string; titulo: string; descripcion: string; fecha: string; fotos: Foto[] };
export type Menu = { id: string; semana: string; archivo: string };
export type Comunicado = { id: string; titulo: string; texto: string; fecha: string };
export type Codigo = { id: string; residente: string; codigo: string; activo: boolean };
