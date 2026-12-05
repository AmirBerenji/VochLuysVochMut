// Edit the values below. Anything marked TODO is a placeholder until the real detail is known.
export const site = {
  name: 'Voch Luys Voch Mut',
  address: '20, 1 Martiros Saryan St',
  city: 'Yerevan',
  hours: { open: 8, close: 20, label: 'Daily, 8 AM – 8 PM' },
  timezone: 'Asia/Yerevan',
  contact: {
    // TODO: replace with the real phone, e-mail and Instagram handle.
    phone: '', // e.g. '+374XXXXXXXX'; hidden while empty
    email: 'hello@vochluysvochmut.example',
    instagram: 'https://instagram.com/',
  },
}

export const mapsQuery = encodeURIComponent(`${site.name}, ${site.address}, ${site.city}`)
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`
export const mapsEmbed = `https://www.google.com/maps?q=${mapsQuery}&output=embed`
