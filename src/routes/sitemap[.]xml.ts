import { createFileRoute } from '@tanstack/react-router'

const FOOTER_PAGE_PATHS = [
  '/',
  '/vision',
  '/modules',
  '/application',
  '/roadmap',
  '/babna-social',
  '/babna-market',
  '/babna-booking',
  '/babna-pay',
  '/babna-business',
  '/commercants',
  '/hotels',
  '/restaurants',
  '/marques',
  '/institutions',
  '/contact',
  '/faq',
  '/privacy',
  '/terms',
]

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin
        const today = new Date().toISOString().split('T')[0]
        const urls = FOOTER_PAGE_PATHS.map((path) => [
          '  <url>',
          `    <loc>${origin}${path}</loc>`,
          `    <lastmod>${today}</lastmod>`,
          '    <changefreq>weekly</changefreq>',
          `    <priority>${path === '/' ? '1.0' : '0.7'}</priority>`,
          '  </url>',
        ].join('\n'))
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          '</urlset>',
        ].join('\n')
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
