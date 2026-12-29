import { HttpErrorResponse } from '@angular/common/http';

// Usa el mensaje que manda el backend; si no hay respuesta, avisa que no hay conexión
export function mensajeError(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'No se pudo conectar con el servidor. Revisa que el backend esté corriendo.';
  }
  return error.error?.mensaje ?? 'Ocurrió un error inesperado. Intenta de nuevo.';
}

// Un mensaje por cada campo inválido o, si no los hay, el mensaje general
export function mensajesError(error: HttpErrorResponse): string[] {
  const porCampo = Object.values<string>(error.error?.errores ?? {});
  return porCampo.length > 0 ? porCampo : [mensajeError(error)];
}
