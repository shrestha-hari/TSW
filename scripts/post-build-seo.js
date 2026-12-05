import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')
const publicDir = path.join(rootDir, 'public')

const BASE_URL = process.env.SITE_URL || 'https://trikhandeswaraya.com'
const TODAY = new Date().toISOString().split('T')[0]

// Define all public crawlable routes with SEO metadata
const ROUTES = [
  {
    path: '/',
    dir: '',
    title: 'Trikhande Swaraya | Premium Herbs & Herbal Products from Nepal',
    description:
      'Premium Nepalese herbs and herbal products, sustainably sourced from Himalayan hills and Terai forests with verified organic origins and lab-tested purity.',
    priority: '1.0',
    changefreq: 'weekly',
    heading: 'Trikhande Swaraya',
    subheading: 'Premium Herbs, Herbal Products & Sustainable Sourcing from Nepal',
  },
  {
    path: '/about',
    dir: 'about',
    title: 'About Us | Trikhande Swaraya',
    description:
      'Company profile, reliable herb sourcing, sustainable collection practices, and quality assurance commitment of Trikhande Swaraya, headquartered in Kathmandu, Nepal.',
    priority: '0.8',
    changefreq: 'monthly',
    heading: 'Delivering authentic herbs with integrity and sustainable sourcing',
    subheading: 'Verified Nepalese herbs sourced from Himalayan hills, Terai forests, and sustainable farms.',
  },
  {
    path: '/projects',
    dir: 'projects',
    title: 'Herbs & Herbal Products | Trikhande Swaraya',
    description:
      'Browse premium Nepalese herbs including Jatamansi, Yarsagumba, Panchaule, Kutki, Tulsi, and Himalayan herbal tea with verified organic origins.',
    priority: '0.9',
    changefreq: 'weekly',
    heading: 'Premium herbal products & quality-verified herb collection',
    subheading: 'Sustainably sourced herbs with clear origin records, organic certification, and lab-tested purity.',
  },
  {
    path: '/skills',
    dir: 'skills',
    title: 'Herb Sourcing & Development Services | Trikhande Swaraya',
    description:
      'Comprehensive herbal services: sustainable herb sourcing, traditional processing, extraction, product development, and quality testing across Nepal.',
    priority: '0.8',
    changefreq: 'monthly',
    heading: 'End-to-end herb sourcing & product development solutions',
    subheading: 'From sustainable collection and traditional processing to lab-tested herbal products.',
  },
  {
    path: '/testimonials',
    dir: 'testimonials',
    title: 'Client Reviews & Testimonials | Trikhande Swaraya',
    description:
      'Verified reviews and endorsements from herb buyers, wellness retailers, and commercial clients of Trikhande Swaraya.',
    priority: '0.85',
    changefreq: 'monthly',
    heading: 'Voices of satisfied herb buyers & wellness partners',
    subheading: 'Real experiences from clients who sourced quality-verified herbs with us.',
  },
  {
    path: '/contact',
    dir: 'contact',
    title: 'Contact & Herb Consultation | Trikhande Swaraya',
    description:
      'Book a herb consultation or contact our team for premium Nepalese herbs, herbal products, and sourcing inquiries.',
    priority: '0.7',
    changefreq: 'monthly',
    heading: 'Schedule your herb consultation or speak to our team',
    subheading: 'Direct consultation, quality guidance, and head office in Kathmandu, Nepal.',
  },
  {
    path: '/utilities',
    dir: 'utilities',
    title: 'Herb Weight & Value Calculators | Trikhande Swaraya',
    description:
      'Essential herb calculation suite: convert grams, kilograms, tola, dharni, and viss, plus herb order value, bulk purchase EMI, and drying yield estimators.',
    priority: '0.8',
    changefreq: 'monthly',
    heading: 'Herb Weight Converter & Value Estimation Suite',
    subheading: 'Accurate traditional unit conversions, bulk purchase EMI, and drying yield estimates.',
  },
]

// 1. Generate sitemap.xml
function generateSitemap() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(
  (r) => `  <url>
    <loc>${BASE_URL}${r.path === '/' ? '/' : r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
).join('\n')}
</urlset>
`
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), xml, 'utf8')
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8')
  }
  console.log(`[SEO] Generated sitemap.xml with ${ROUTES.length} canonical routes.`)
}

// 2. Generate robots.txt
function generateRobots() {
  const content = `User-agent: *
Allow: /

Sitemap: ${BASE_URL}/sitemap.xml
`
  fs.writeFileSync(path.join(publicDir, 'robots.txt'), content, 'utf8')
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'robots.txt'), content, 'utf8')
  }
  console.log(`[SEO] Generated robots.txt pointing to ${BASE_URL}/sitemap.xml`)
}

// 3. Static Pre-Rendering (SSG) for static hosts
function prerenderStaticPages() {
  const baseHtmlPath = path.join(distDir, 'index.html')
  if (!fs.existsSync(baseHtmlPath)) {
    console.warn('[SEO] dist/index.html not found, skipping static prerender.')
    return
  }

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8')

  for (const route of ROUTES) {
    if (!route.dir) {
      // Root index.html - update canonical & title
      let rootHtml = baseHtml
      rootHtml = replaceMetaTags(rootHtml, route)
      fs.writeFileSync(baseHtmlPath, rootHtml, 'utf8')
      continue
    }

    const routeDir = path.join(distDir, route.dir)
    fs.mkdirSync(routeDir, { recursive: true })

    const routeHtmlPath = path.join(routeDir, 'index.html')
    let prerenderedHtml = replaceMetaTags(baseHtml, route)
    // Fix relative links for nested directories (e.g. ./assets -> ../assets)
    prerenderedHtml = prerenderedHtml
      .replaceAll('href="./', 'href="../')
      .replaceAll('src="./', 'src="../')
    fs.writeFileSync(routeHtmlPath, prerenderedHtml, 'utf8')
    console.log(`[SSG] Prerendered static page: dist/${route.dir}/index.html`)
  }
}

function replaceMetaTags(html, route) {
  const canonicalUrl = `${BASE_URL}${route.path === '/' ? '/' : route.path}`

  let result = html

  // Title
  result = result.replace(/<title>.*?<\/title>/is, `<title>${route.title}</title>`)

  // Canonical tag
  if (result.includes('<link rel="canonical"')) {
    result = result.replace(
      /<link rel="canonical"[^>]*>/is,
      `<link rel="canonical" href="${canonicalUrl}" />`
    )
  } else {
    result = result.replace(
      '</head>',
      `  <link rel="canonical" href="${canonicalUrl}" />\n</head>`
    )
  }

  // Meta description
  result = result.replace(
    /<meta name="description"[^>]*>/is,
    `<meta name="description" content="${route.description}" />`
  )

  // Open Graph
  result = result.replace(
    /<meta property="og:title"[^>]*>/is,
    `<meta property="og:title" content="${route.title}" />`
  )
  result = result.replace(
    /<meta property="og:description"[^>]*>/is,
    `<meta property="og:description" content="${route.description}" />`
  )
  result = result.replace(
    /<meta property="og:url"[^>]*>/is,
    `<meta property="og:url" content="${canonicalUrl}" />`
  )

  // Twitter
  result = result.replace(
    /<meta property="twitter:title"[^>]*>/is,
    `<meta property="twitter:title" content="${route.title}" />`
  )
  result = result.replace(
    /<meta property="twitter:description"[^>]*>/is,
    `<meta property="twitter:description" content="${route.description}" />`
  )

  // Fallback crawler content inside #root for crawlers without JS
  const crawlerFallback = `
    <div id="root">
      <main style="max-width:1200px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;">
        <h1 style="font-size:2rem;font-weight:bold;color:#111827;">${route.heading}</h1>
        <p style="color:#166534;font-size:1.1rem;margin-top:8px;">${route.subheading}</p>
        <p style="color:#4B5563;margin-top:16px;">${route.description}</p>
      </main>
    </div>`

  result = result.replace(/<div id="root"><\/div>/is, crawlerFallback.trim())

  return result
}

// 4. Pre-compress all static assets with Gzip and Brotli
function compressAssets() {
  if (!fs.existsSync(distDir)) return

  const compressibleExtensions = ['.html', '.js', '.css', '.svg', '.json', '.xml', '.txt']
  let count = 0
  let originalBytes = 0
  let gzipBytes = 0
  let brotliBytes = 0

  function walkAndCompress(dir) {
    const files = fs.readdirSync(dir)
    for (const file of files) {
      const fullPath = path.join(dir, file)
      const stat = fs.statSync(fullPath)

      if (stat.isDirectory()) {
        walkAndCompress(fullPath)
      } else {
        const ext = path.extname(file).toLowerCase()
        if (compressibleExtensions.includes(ext) && !file.endsWith('.gz') && !file.endsWith('.br')) {
          const content = fs.readFileSync(fullPath)
          originalBytes += content.length

          // Gzip compression (level 9 maximum)
          const gzipped = zlib.gzipSync(content, { level: 9 })
          fs.writeFileSync(`${fullPath}.gz`, gzipped)
          gzipBytes += gzipped.length

          // Brotli compression (level 11 maximum quality)
          const brotli = zlib.brotliCompressSync(content, {
            params: {
              [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
            },
          })
          fs.writeFileSync(`${fullPath}.br`, brotli)
          brotliBytes += brotli.length

          count++
        }
      }
    }
  }

  walkAndCompress(distDir)
  const gzipSaved = (((originalBytes - gzipBytes) / originalBytes) * 100).toFixed(1)
  const brotliSaved = (((originalBytes - brotliBytes) / originalBytes) * 100).toFixed(1)

  console.log(
    `[Compression] Pre-compressed ${count} assets: Gzip (${gzipSaved}% smaller) · Brotli (${brotliSaved}% smaller)`
  )
}

// Run all tasks
console.log('[Build] Executing Post-Build SEO & Optimization Pipeline...')
generateSitemap()
generateRobots()
prerenderStaticPages()
compressAssets()
console.log('[Build] Pipeline completed successfully.')
