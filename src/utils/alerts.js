import Swal from 'sweetalert2';

// Alerta de éxito reutilizable
export const alertaExito = (titulo, texto = '') =>
  Swal.fire({
    icon: 'success',
    title: titulo,
    text: texto,
    confirmButtonText: 'Aceptar',
    confirmButtonColor: '#ec4899',
  });

// Alerta de error reutilizable
export const alertaError = (titulo, texto = '') =>
  Swal.fire({
    icon: 'error',
    title: titulo,
    text: texto,
    confirmButtonColor: '#ec4899',
  });

// Cuadro de confirmación antes de eliminar registros
export const confirmar = (titulo, texto = '') =>
  Swal.fire({
    icon: 'question',
    title: titulo,
    text: texto,
    showCancelButton: true,
    confirmButtonText: 'Sí, eliminar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#db2777',
  }).then((r) => r.isConfirmed);
