export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },
  css: ['ant-design-vue/dist/reset.css', '~/assets/css/main.css'],
  app: {
    head: {
      title: 'Tiệm Hoa HiHi',
      meta: [
        {
          name: 'description',
          content: 'Shop hoa tươi Tiệm Hoa HiHi với bó hoa, giỏ hoa và quà tặng xinh xắn.'
        }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@500;600;700;800&family=Nunito:wght@400;600;700;800&display=swap'
        }
      ]
    }
  }
})
