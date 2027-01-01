import { defineConfig } from 'vitepress'

/**
 * The currentYear only evaluates during deployment, not every time the site loads.
 * To update, run the Github Action.
 */
const currentYear = new Date().getFullYear();

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: "/",
  title: "Tommy's Blog",
  description: "Welcome to my corner of the web. This is my digital journal where I post my life updates and whatever’s on my mind.",
  head: [
    ['link', { rel: 'icon', href: '/tb_logo.png' }]
  ],
  themeConfig: {
    logo: '/tb_logo.png',

    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Blog posts', link: '/blog-posts' }
    ],

    footer: {
      copyright: `Copyright © ${currentYear} | tommys-blog`
    }

    // sidebar: [
    //   {
    //     text: 'BlogPosts',
    //     items: [
    //       { text: 'Earthrise', link: '/blog-posts/earthrise' },
    //     ]
    //   }
    // ],

    // socialLinks: [
    //   { icon: 'github', link: 'https://github.com/vuejs/vitepress' }
    // ]
  }
})
