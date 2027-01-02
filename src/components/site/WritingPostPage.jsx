import React, { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import SiteLayout from './SiteLayout';
import { getWritingPost, readingMinutes } from '../../data/writing';
import './WritingPage.css';

export default function WritingPostPage() {
  const { slug } = useParams();
  const post = getWritingPost(slug);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (post) document.title = `${post.title} — Aurick Anwar`;
  }, [post, slug]);

  if (!post) return <Navigate to="/writing" replace />;

  return (
    <SiteLayout>
      <article className="writing-post">
        <Link to="/writing" className="writing-back">
          ← Writing
        </Link>
        <h1 className="writing-post-title">{post.title}</h1>
        <p className="writing-post-meta">
          {post.date} · {readingMinutes(post)} min read
        </p>

        {post.intro.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {post.sections.map((section) => (
          <section key={section.heading} className="writing-section">
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.photos?.map((photo) => (
              <figure key={photo.src} className="writing-photo">
                <img src={photo.src} alt={photo.alt || ''} />
                {photo.caption && <figcaption>{photo.caption}</figcaption>}
              </figure>
            ))}
            {section.subsections?.map((sub) => (
              <div key={sub.heading} className="writing-subsection">
                <h3>{sub.heading}</h3>
                {sub.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {sub.photos?.map((photo) => (
                  <figure key={photo.src} className="writing-photo">
                    <img src={photo.src} alt={photo.alt || ''} />
                    {photo.caption && <figcaption>{photo.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            ))}
          </section>
        ))}
      </article>
    </SiteLayout>
  );
}
