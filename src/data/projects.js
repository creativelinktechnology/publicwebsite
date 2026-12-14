// Portfolio content.
//
// To add a screenshot: put the image in /public/images/portfolio/ and set `image`
// to its path, e.g. image: "/images/portfolio/my-project.png".
// Until an image is set, the card shows an empty screenshot frame.

export const websites = [
    {
        name: "Fatafat Sewa",
        category: "E-commerce · Electronics",
        url: "https://fatafatsewa.com/",
        image: "/images/portfolio/fatafat-sewa.webp",
    },
    {
        name: "Bindabasini Logistics",
        category: "Logistics & Supply Chain",
        url: "https://www.bindabasinilogistics.com.np/",
        image: "/images/portfolio/bindabasini-logistics.webp",
    },
    {
        name: "Soosung Forklift",
        category: "Material Handling · UAE",
        url: "https://soosungforklift.ae/",
        image: "/images/portfolio/soosung-forklift.webp",
    },
    {
        name: "Blissful Himalayas",
        category: "Travel & Trekking",
        url: "https://blissfulhimalayas.com/",
        image: "/images/portfolio/blissful-himalayas.webp",
    },
    {
        name: "Yantra Legal",
        category: "Law Firm · Australia",
        url: "https://yantralegal.com.au/",
        image: "/images/portfolio/yantra-legal.webp",
    },
    {
        name: "Travel with Baniya",
        category: "Travel & Tours",
        url: "https://travelwithbaniya.com/",
        image: "/images/portfolio/travel-with-baniya.webp",
    },
    {
        name: "Nepal Trekking Planner",
        category: "Travel & Trekking",
        url: "https://www.nepaltrekkingplanner.com",
        image: "/images/portfolio/nepal-trekking-planner.webp",
    },
    {
        name: "Real Himalaya",
        category: "Travel & Trekking",
        url: "https://www.realhimalaya.com",
        image: "/images/portfolio/real-himalaya.webp",
    },
    {
        name: "Neupane Legal",
        category: "Law Firm",
        url: "https://www.neupanelegal.com",
        image: "/images/portfolio/neupane-legal.webp",
    },
    {
        name: "Himalayan Lawyers",
        category: "Law Firm",
        url: "https://himalayanlawyers.com",
        image: "",
    },
    {
        name: "Khaitan & Co",
        category: "Law Firm",
        url: "https://www.khaitanco.com",
        image: "/images/portfolio/khaitan-co.webp",
    },
    {
        name: "TuPearl Cafe",
        category: "Cafe",
        url: "https://www.tupearl.cafe/",
        image: "/images/portfolio/tupearl-cafe.webp",
    },
    {
        name: "Mega Shop Nepal",
        category: "E-commerce",
        url: "https://megashopnepal.com/",
        image: "/images/portfolio/mega-shop-nepal.webp",
    },
    {
        name: "Global TV Khabar",
        category: "News & Media",
        url: "https://www.globaltvkhabar.com/",
        image: "/images/portfolio/global-tv-khabar.webp",
    },
];

// Confidential projects are not listed here (see scripts/publish-private.mjs); these only count them.
export const confidentialWebsites = 2;
export const confidentialSoftware = 4;

export const software = [
    {
        client: "TuPearl Cafe",
        name: "Restaurant Management",
        type: "Restaurant POS with mobile app",
        description:
            "Restaurant management software with a companion app: table and takeaway orders, send to kitchen, billing with VAT, menu, expenses and credit tracking.",
        tags: ["Restaurant", "POS", "Mobile app"],
        url: "https://www.tupearl.cafe/",
        image: "/images/portfolio/tupearl-pos.webp",
    },
    {
        client: "KK Mart",
        name: "Point of Sale",
        type: "Retail POS",
        description:
            "Billing and point-of-sale system for KK Mart's convenience stores, covering sales, inventory and day-end reporting.",
        tags: ["Retail", "POS", "Inventory"],
        url: "",
        image: "/images/portfolio/kk-mart-pos.webp",
    },
    {
        client: "Future Generation Nepal",
        name: "CRM & Accounting",
        type: "NGO management software",
        description:
            "CRM and accounting software for a non-profit working on child protection, with project-wise tracking of funds and expenses.",
        tags: ["NGO", "CRM", "Accounting"],
        url: "https://www.futuregenerationnepal.org/",
        image: "/images/portfolio/future-generation-nepal.webp",
    },
    {
        client: "Palincha Nepal",
        name: "Accounting & Leads Funnel",
        type: "Accounting and sales pipeline",
        description:
            "Accounting software combined with a leads funnel, so enquiries can be followed from first contact through to invoice.",
        tags: ["Accounting", "Sales", "CRM"],
        url: "",
        image: "/images/portfolio/palincha.webp",
    },
    {
        client: "Sky Consultancy Nepal",
        name: "Custom CRM",
        type: "Client management",
        description:
            "CRM built around the consultancy's own process, from client records and follow-ups to file status and documents.",
        tags: ["CRM", "Workflow"],
        url: "",
        image: "/images/portfolio/sky-consultancy.webp",
    },
    {
        client: "Lions Clubs District 325 L",
        name: "District App & Accounts",
        type: "Custom app, accounts and loyalty",
        description:
            "Custom app for the district, an inter-club accounts system, and a customer loyalty app.",
        tags: ["Mobile app", "Accounting", "Loyalty"],
        url: "",
        image: "/images/portfolio/lions-325l.webp",
    },
    {
        client: "Swoham",
        name: "Swoham App",
        type: "Meditation app · Australia",
        description:
            "Meditation app for an Australian client, with guided sessions and a calm, simple experience on mobile.",
        tags: ["Wellness", "Mobile app"],
        url: "",
        image: "/images/portfolio/swoham.webp",
    },
];
