import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import './Blog.css';
import PageHeader from '../components/ui/PageHeader';
import { posts } from '../data/blog';

const Blog = () => (
    <>
        <PageHeader
            title="Software development in Nepal"
            lead="Practical guides on choosing an IT company, building custom software, websites and mobile apps, and putting AI to work."
        />
        <section className="section">
            <div className="wrap post-list">
                {posts.map((post) => (
                    <Link key={post.slug} to={`/blog/${post.slug}`}>
                        <h2>{post.title}</h2>
                        <p>{post.excerpt}</p>
                        <ArrowUpRight size={28} aria-hidden="true" />
                    </Link>
                ))}
            </div>
        </section>
    </>
);

export default Blog;
