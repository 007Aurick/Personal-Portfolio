import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import SiteLayout from './SiteLayout';
import { WRITING_POSTS, readingMinutes } from '../../data/writing';
import './WritingPage.css';

export default function WritingPage() {
  useEffect(() => {
    document.title = 'Writing — Aurick Anwar';
  }, []);

  return (
    <SiteLayout>
      <section className="writing-index" aria-labelledby="writing-heading">
        <h1 id="writing-heading" className="writing-index-title">
          Writing
        </h1>
        <ul className="writing-index-list">
          {WRITING_POSTS.map((post) => (
            <li key={post.slug}>
              <Link to={`/writing/${post.slug}`} className="writing-index-link">
                <span className="writing-index-name">{post.title}</span>
                <span className="writing-index-meta">
                  {post.date} · {readingMinutes(post)} min read
                </span>
              </Link>
              <p className="writing-index-dek">{post.dek}</p>
            </li>
          ))}
        </ul>
      </section>
    </SiteLayout>
  );
}
