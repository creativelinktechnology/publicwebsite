import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, headTags } from '../../seo/site';

// Keeps <head> in step with the current page during in-app navigation.
const Seo = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const seo = getSeo(pathname);
        document.title = seo.title;
        document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
        headTags(seo).forEach(([tag, attrs, text]) => {
            const el = document.createElement(tag);
            Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
            el.setAttribute('data-seo', '');
            if (text) el.textContent = text;
            document.head.appendChild(el);
        });
    }, [pathname]);

    return null;
};

export default Seo;
