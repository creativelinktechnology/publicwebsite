import React from 'react';
import { Link, useParams } from 'react-router-dom';
import './Blog.css';
import PageHeader from '../components/ui/PageHeader';
import Button from '../components/ui/Button';
import NotFound from './NotFound';
import { posts } from '../data/blog';

const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

const Block = ({ type, content }) => {
    if (type === 'h2') return <h2>{content}</h2>;
    if (type === 'ul') return <ul>{content.map((item) => <li key={item}>{item}</li>)}</ul>;
    return <p>{content}</p>;
};

const BlogPost = () => {
    const { slug } = useParams();
    const post = posts.find((p) => p.slug === slug);

    if (!post) return <NotFound />;

    return (
        <article className="post-page">
            <PageHeader title={post.title} lead={post.description}>
                <nav className="post-crumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link> / <Link to="/blog">Blog</Link> ·{' '}
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                </nav>
            </PageHeader>

            <div className="section">
                <div className="wrap post-body">
                    <div className="prose">
                        {post.body.map(([type, content], i) => <Block key={i} type={type} content={content} />)}
                        {post.faqs && (
                            <>
                                <h2>Frequently asked questions</h2>
                                {post.faqs.map(([q, a]) => (
                                    <React.Fragment key={q}>
                                        <h3>{q}</h3>
                                        <p>{a}</p>
                                    </React.Fragment>
                                ))}
                            </>
                        )}
                        <p>See our <Link to="/services">services</Link> and <Link to="/portfolio">recent work</Link>.</p>
                        <Button to="/contact" variant="ink" style={{ textDecoration: 'none', marginTop: 16 }}>Discuss your project</Button>
                    </div>

                    <aside className="post-aside">
                        <h2>Related guides</h2>
                        {posts.filter((p) => p.slug !== slug).map((p) => (
                            <Link key={p.slug} to={`/blog/${p.slug}`}>{p.title}</Link>
                        ))}
                    </aside>
                </div>
            </div>
        </article>
    );
};

export default BlogPost;
