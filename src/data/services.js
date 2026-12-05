import { Code, Globe, Smartphone, Drone, Megaphone, PenTool, Printer } from 'lucide-react';

export const services = [
    {
        id: 'software',
        icon: Code,
        title: 'Software Development',
        short: 'Accounting, CRM, ERP, POS and trading platforms built around how you work.',
        text: 'Custom software for the way your organisation works: accounting, CRM, ERP, POS, trading platforms and internal tools. We take it from requirements through to deployment, training and support.',
        points: ['Accounting & finance systems', 'CRM and lead management', 'POS and inventory', 'Trading & fintech platforms'],
    },
    {
        id: 'web',
        icon: Globe,
        title: 'Web Development',
        short: 'Fast corporate sites, online stores and news portals you can update yourself.',
        text: 'Fast, well-built websites for companies, law firms, travel operators, media houses and online stores, with content you can update yourself.',
        points: ['Corporate websites', 'E-commerce', 'News & media portals', 'Booking and enquiry flows'],
    },
    {
        id: 'apps',
        icon: Smartphone,
        title: 'App Development',
        short: 'Android and iOS apps for learning, loyalty, trading and wellness.',
        text: 'Android and iOS apps, from learning platforms and loyalty apps to trading and wellness apps. We also maintain and support apps that are already live.',
        points: ['Android & iOS', 'Learning & LMS apps', 'Loyalty and member apps', 'Ongoing app support'],
    },
    {
        id: 'drone',
        icon: Drone,
        title: 'Drone Technology',
        short: 'Aerial photo, video and mapping for sites, tourism, events and surveys.',
        text: 'Aerial photography, video and mapping for projects where the view from above matters, such as construction sites, tourism, events and land surveys.',
        points: ['Aerial photo & video', 'Mapping & surveys', 'Site progress monitoring', 'Tourism & event coverage'],
    },
    {
        id: 'marketing',
        icon: Megaphone,
        title: 'Digital Marketing',
        short: 'Social, search and paid campaigns with plain reporting.',
        text: 'Social media, search and paid campaigns that bring in real enquiries, with plain reporting on what is working.',
        points: ['Social media management', 'SEO', 'Paid ads', 'Content'],
    },
    {
        id: 'design',
        icon: PenTool,
        title: 'Graphic Design & Branding',
        short: 'Logos, identity and material that stay consistent everywhere.',
        text: 'Logos, brand identity and marketing material that look consistent everywhere your customers see you.',
        points: ['Logo & identity', 'Brand guidelines', 'Social creatives', 'Brochures & reports'],
    },
    {
        id: 'printing',
        icon: Printer,
        title: 'Printing Services',
        short: 'Stationery, brochures and banners, designed and printed under one roof.',
        text: 'Business cards, brochures, banners and branded stationery, designed and printed under one roof.',
        points: ['Business stationery', 'Brochures & catalogues', 'Banners & signage', 'Event material'],
    },
];

export const steps = [
    { title: 'Understand', text: 'We sit with your team to learn how the work is done today and what needs to change.' },
    { title: 'Plan', text: 'You get a written scope, timeline and quote before any work starts.' },
    { title: 'Build', text: 'We build in short stages and show you working progress along the way.' },
    { title: 'Support', text: 'After launch we train your staff and stay on hand for updates and fixes.' },
];
