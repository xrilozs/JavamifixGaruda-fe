import Swal from 'sweetalert2'

const buttonSuccess = "main-bg text-white font-semibold py-2 px-6 rounded hover:bg-blue-700 w-full block"
const buttonError = "bg-red-500 text-white font-semibold py-2 px-6 rounded hover:bg-red-700 w-full block"
const buttonInfo = "bg-gray-500 text-white font-semibold py-2 px-6 rounded hover:bg-gray-700 w-full block"

export function useSweetAlert() {
  const showAlert = (title: string, text: string, icon: 'success' | 'error' | 'info', allowHtml: boolean = false) => {
    return Swal.fire({
      title,
      ...(allowHtml ? { html: text } : { text }),
      icon,
      confirmButtonText: 'OK',
      customClass: {
        confirmButton: icon === 'success'
          ? buttonSuccess
          : icon === 'error'
            ? buttonError
            : buttonInfo
      },
      buttonsStyling: false
    })
  }

  return { showAlert }
}
