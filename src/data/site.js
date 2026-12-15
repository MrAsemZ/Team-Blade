export const site = {
  name: 'Blade',
  email: 'alzaghal.asem@gmail.com',
  web3formsKey: import.meta.env.VITE_WEB3FORMS_CONTACT_KEY?.trim() || '',
  bookingLink: import.meta.env.VITE_BOOKING_URL?.trim() || '',
}

export const navigation = [
  { to: '/services', label: 'Services' },
  { to: '/work', label: 'Work' },
  { to: '/process', label: 'Process' },
  { to: '/team', label: 'Team' },
]
