import Swal from 'sweetalert2'

const Toast = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2600,
  timerProgressBar: true,
  background: '#141519',
  color: '#FFFFFF',
  iconColor: '#E5A94C',
  customClass: {
    popup: 'rounded-xl border border-[#E5A94C]/35 shadow-2xl',
    title: 'text-[13.5px] font-semibold',
    timerProgressBar: 'bg-gradient-to-r from-[#D99B38] to-[#F3BE63]',
  },
  didOpen: (toast) => {
    toast.onmouseenter = Swal.stopTimer
    toast.onmouseleave = Swal.resumeTimer
  },
})

export const toastSuccess = (title) =>
  Toast.fire({
    icon: 'success',
    title,
    iconColor: '#22C55E',
  })

export const toastInfo = (title) =>
  Toast.fire({
    icon: 'info',
    title,
    iconColor: '#E5A94C',
  })

export const toastError = (title) =>
  Toast.fire({
    icon: 'error',
    title,
    iconColor: '#F43F5E',
  })

export const showLoginSuccess = async () => {
  await Swal.fire({
    icon: 'success',
    title: 'Welcome Back!',
    text: 'Signed in to LAA Admin Dashboard successfully.',
    timer: 1500,
    showConfirmButton: false,
    background: '#FFFFFF',
    color: '#141416',
    iconColor: '#D99B38',
    customClass: {
      popup: 'rounded-2xl border border-[#E4D8C1] shadow-2xl',
    },
  })
}

export const confirmLogout = async () => {
  const result = await Swal.fire({
    title: 'Sign out?',
    text: 'You will be logged out of the LAA Admin Panel.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, Sign Out',
    cancelButtonText: 'Cancel',
    reverseButtons: true,
    background: '#FFFFFF',
    color: '#141416',
    iconColor: '#D99B38',
    confirmButtonColor: '#141416',
    cancelButtonColor: '#E5E0D5',
    customClass: {
      popup: 'rounded-2xl border border-[#E4D8C1] shadow-2xl',
      confirmButton: 'rounded-xl px-5 py-2.5 font-bold text-[#F3BE63]',
      cancelButton: 'rounded-xl px-5 py-2.5 font-semibold text-[#141416]',
    },
  })
  return result.isConfirmed
}
