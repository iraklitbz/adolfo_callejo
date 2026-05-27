export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'Adolfo Callejo Fotografía',
      link: [
        { rel: 'icon', type: 'image/jpeg', href: 'https://res.cloudinary.com/dnrtb2xev/image/upload/w_32,h_32,c_fill/v1779869698/logo_sir5er.jpg' }
      ],
      meta: [
        { name: 'description', content: 'Página web personal de Adolfo Callejo. Fotografia profesional.' },
        { name: 'keywords', content: 'fotografo madrid, estudio fotografico madrid, fotografo profesional madrid' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, maximum-scale=1' }
      ]
    }
  },
  runtimeConfig: {
    cloudinaryApiKey: process.env.CLOUDINARY_API_KEY,
    cloudinaryApiSecret: process.env.CLOUDINARY_API_SECRET,
    public: {
      cloudinaryCloudName: process.env.CLOUDINARY_CLOUD_NAME
    }
  }
})
