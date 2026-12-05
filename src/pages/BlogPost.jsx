import React from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import './Page.css';
import './Blog.css';
import Button from '../components/Button/Button';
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
    const navigate = useNavigate();
    const post = posts.find((p) => p.slug === slug);

    if (!post) return <NotFound />;

    return (
        <article className="page blog-post">
            <div className="blog-post-container">
                <nav className="blog-breadcrumb" aria-label="Breadcrumb">
                    <Link to="/">Home</Link> / <Link to="/blog">Blog</Link>
                </nav>
                <h1>{post.title}</h1>
                <p className="blog-date">
                    Creative Link Technology · <time dateTime={post.date}>{formatDate(post.date)}</time>
                </p>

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

                <h2>Related guides</h2>
                <ul>
                    {posts.filter((p) => p.slug !== slug).map((p) => (
                        <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>
                    ))}
                </ul>
                <p>
                    See our <Link to="/services">services</Link> and <Link to="/portfolio">recent work</Link>.
                </p>

                <Button onClick={() => navigate('/contact')}>Discuss your project</Button>
            </div>
        </article>
    );
};

export default BlogPost;
