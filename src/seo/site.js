// Single source of truth for page titles, descriptions and structured data.
// Used in the browser (Seo.jsx) and at build time (scripts/prerender.mjs).
import { posts } from '../data/blog.js';

export const SITE = {
    url: 'https://www.creativelinktechnology.com',
    name: 'Creative Link Technology',
    shortName: 'Creative Link',
    phone: '+977-9861202517',
    email: 'manish@creativelinktechnology.com',
    facebook: 'https://www.facebook.com/creativelinkpvtltd',
    image: '/og-image.jpg',
};

const abs = (path) => SITE.url + path;
const ORG_ID = `${SITE.url}/#organization`;

const organization = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: ['Creative Link', 'CreativeLink Technology', 'Creative Link Pvt. Ltd.'],
    url: abs('/'),
    logo: abs('/logo.png'),
    image: abs(SITE.image),
    telephone: SITE.phone,
    email: SITE.email,
    address: {
        '@type': 'PostalAddress',
        streetAddress: 'Yeti Plaza, Bagbazar',
        addressLocality: 'Kathmandu',
        addressCountry: 'NP',
    },
    areaServed: ['Nepal', 'Australia', 'United Arab Emirates'],
    sameAs: [SITE.facebook],
    knowsAbout: [
        'Software development',
        'Custom software',
        'AI-powered software',
        'Mobile app development',
        'Website development',
        'Digital marketing',
    ],
};

const website = {
    '@type': 'WebSite',
    '@id': `${SITE.url}/#website`,
    url: abs('/'),
    name: SITE.name,
    publisher: { '@id': ORG_ID },
};

const pages = {
    '/': {
        title: 'Software Development Company in Nepal | Creative Link Technology',
        description:
            'Creative Link Technology is an IT company in Kathmandu building custom software, AI-powered tools, mobile apps and custom websites for businesses in Nepal.',
    },
    '/services': {
        title: 'Software, Web & Mobile App Development in Nepal | Creative Link',
        description:
            'Custom software, website and mobile app development in Nepal, plus drone services, digital marketing, design and printing from one Kathmandu team.',
        crumb: 'Services',
    },
    '/portfolio': {
        title: 'Our Work: Websites & Custom Software in Nepal | Creative Link',
        description:
            'Websites and custom software built by Creative Link Technology: trading platforms, accounting, CRM, POS and learning apps for clients in Nepal, Australia and the UAE.',
        crumb: 'Portfolio',
    },
    '/about': {
        title: 'About Creative Link Technology | IT Company in Kathmandu, Nepal',
        description:
            'Meet Creative Link Technology, an IT company in Bagbazar, Kathmandu building software, websites and mobile apps that organisations use every day.',
        crumb: 'About Us',
    },
    '/contact': {
        title: 'Contact Creative Link Technology | Bagbazar, Kathmandu',
        description:
            'Talk to Creative Link Technology about your software, website or mobile app. Call +977 9861202517 or visit Yeti Plaza, Bagbazar, Kathmandu.',
        crumb: 'Contact',
    },
    '/blog': {
        title: 'Blog: Software Development in Nepal | Creative Link Technology',
        description:
            'Practical guides on software development in Nepal: choosing an IT company, custom websites, mobile apps and AI-powered software.',
        crumb: 'Blog',
    },
};

export const routes = [...Object.keys(pages), ...posts.map((p) => `/blog/${p.slug}`)];

const breadcrumbs = (trail) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', '/'], ...trail].map(([name, path], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item: abs(path),
    })),
});

export function getSeo(pathname) {
    const path = pathname.replace(/\/+$/, '') || '/';
    const post = posts.find((p) => `/blog/${p.slug}` === path);

    if (post) {
        const graph = [
            organization,
            {
                '@type': 'BlogPosting',
                headline: post.title,
                description: post.description,
                datePublished: post.date,
                dateModified: post.date,
                mainEntityOfPage: abs(path),
                image: abs(SITE.image),
                author: { '@id': ORG_ID },
                publisher: { '@id': ORG_ID },
            },
            breadcrumbs([['Blog', '/blog'], [post.title, path]]),
        ];
        if (post.faqs?.length) {
            graph.push({
                '@type': 'FAQPage',
                mainEntity: post.faqs.map(([q, a]) => ({
                    '@type': 'Question',
                    name: q,
                    acceptedAnswer: { '@type': 'Answer', text: a },
                })),
            });
        }
        return { path, title: post.metaTitle, description: post.description, type: 'article', graph };
    }

    const page = pages[path];
    // Private page: kept out of search results and the sitemap.
    if (path === '/admin') return { path, title: 'Admin | Creative Link Technology', description: '', noindex: true };
    if (!page) {
        return {
            path,
            title: 'Page not found | Creative Link Technology',
            description: 'The page you are looking for does not exist.',
            noindex: true,
        };
    }

    const graph = [organization, website];
    if (page.crumb) graph.push(breadcrumbs([[page.crumb, path]]));
    return { path, ...page, type: 'website', graph };
}

// Head tags as [tagName, attributes, textContent].
export function headTags(seo) {
    if (seo.noindex) {
        return [
            ['meta', { name: 'description', content: seo.description }],
            ['meta', { name: 'robots', content: 'noindex' }],
        ];
    }
    const url = abs(seo.path);
    const image = abs(SITE.image);
    const meta = (key, name, content) => ['meta', { [key]: name, content }];
    return [
        meta('name', 'description', seo.description),
        meta('name', 'robots', 'index, follow, max-image-preview:large'),
        ['link', { rel: 'canonical', href: url }],
        meta('property', 'og:type', seo.type),
        meta('property', 'og:site_name', SITE.name),
        meta('property', 'og:locale', 'en_US'),
        meta('property', 'og:title', seo.title),
        meta('property', 'og:description', seo.description),
        meta('property', 'og:url', url),
        meta('property', 'og:image', image),
        meta('name', 'twitter:card', 'summary_large_image'),
        meta('name', 'twitter:title', seo.title),
        meta('name', 'twitter:description', seo.description),
        meta('name', 'twitter:image', image),
        [
            'script',
            { type: 'application/ld+json' },
            JSON.stringify({ '@context': 'https://schema.org', '@graph': seo.graph }).replace(/</g, '\\u003c'),
        ],
    ];
}
