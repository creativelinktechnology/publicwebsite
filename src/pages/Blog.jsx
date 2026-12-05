import React from 'react';
import { Link } from 'react-router-dom';
import './Page.css';
import './Blog.css';
import { posts } from '../data/blog';

const Blog = () => (
    <section className="page blog-page">
        <div className="page-container">
            <header className="page-intro">
                <div>
                    <span className="section-tag">Blog</span>
                    <h1 className="page-title">
                        Software development in <span>Nepal</span>
                    </h1>
                </div>
                <p className="page-lead">
                    Practical guides on choosing an IT company, building custom software, websites
                    and mobile apps, and putting AI to work.
                </p>
            </header>

            <div className="blog-grid">
                {posts.map((post) => (
                    <Link key={post.slug} to={`/blog/${post.slug}`} className="blog-card">
                        <h2>{post.title}</h2>
                        <p>{post.excerpt}</p>
                        <span>Read guide →</span>
                    </Link>
                ))}
            </div>
        </div>
    </section>
);

export default Blog;
