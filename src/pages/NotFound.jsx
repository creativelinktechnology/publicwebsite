import React from 'react';
import { Link } from 'react-router-dom';
import './Page.css';
import './Blog.css';

const NotFound = () => (
    <section className="page blog-post">
        <div className="blog-post-container">
            <h1>Page not found</h1>
            <p>
                The page you are looking for does not exist. Go to the <Link to="/">home page</Link> or
                read our <Link to="/blog">blog</Link>.
            </p>
        </div>
    </section>
);

export default NotFound;
