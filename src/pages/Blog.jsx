import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  Tag,
  Search,
  Share2,
} from 'lucide-react';
import { blogPostsData } from '../utils/dummyData';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import { useToast } from '../hooks/useToast';

export const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingArticle, setReadingArticle] = useState(null);
  const toast = useToast();

  const categories = ['All', 'Strength & Science', 'Nutrition', 'Recovery & Wellness', 'Conditioning', 'Mindset & Habits'];

  const filteredPosts = blogPostsData.filter((post) => {
    const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleShare = (post) => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success(`Link to "${post.title}" copied to clipboard!`);
  };

  return (
    <div className="blog-page">
      <section className="page-hero">
        <div className="container">
          <span className="badge badge-primary badge-md page-hero-badge">
            <BookOpen size={14} /> The FlexiFit Journal
          </span>
          <h1 className="page-hero-title">Evidence-Based Fitness & Wellness</h1>
          <p className="page-hero-desc">
            Deep dives into exercise physiology, nutrient timing, cold therapy, and habit architecture authored by our accredited master trainers.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingBottom: '5rem' }}>
        {/* Search & Category Tabs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '3rem' }}>
          <div style={{ maxWidth: '460px', margin: '0 auto', width: '100%' }}>
            <div className="input-wrapper">
              <Search size={18} className="input-icon" />
              <input
                type="text"
                placeholder="Search articles by topic, keyword, coach..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field with-icon"
              />
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`btn btn-sm ${selectedCategory === cat ? 'btn-primary' : 'btn-outline'}`}
                style={{ borderRadius: 'var(--radius-full)' }}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Posts Grid */}
        <div className="blog-grid">
          {filteredPosts.map((post) => (
            <div key={post.id} className="blog-card">
              <div className="blog-card-media">
                <img src={post.image} alt={post.title} className="blog-card-img" />
              </div>
              <div className="blog-card-body">
                <div className="blog-meta-top">
                  <Badge variant="primary" size="sm">{post.category}</Badge>
                  <span>{post.readTime}</span>
                </div>
                <h3 className="blog-card-title">{post.title}</h3>
                <p className="blog-card-excerpt">{post.excerpt}</p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem' }}>
                  {post.tags.map((tag, i) => (
                    <span key={i} className="badge badge-neutral badge-sm">
                      #{tag}
                    </span>
                  ))}
                </div>

                <div className="blog-author-row">
                  <div>
                    <span style={{ fontWeight: 700, color: 'var(--text-main)', display: 'block' }}>
                      {post.author}
                    </span>
                    <span>{post.date}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '0.35rem' }}>
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={() => handleShare(post)}
                      title="Share article"
                    >
                      <Share2 size={14} />
                    </button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setReadingArticle(post)}
                    >
                      Read
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Article Reader Modal */}
      <Modal
        isOpen={!!readingArticle}
        onClose={() => setReadingArticle(null)}
        title={readingArticle?.title}
        subtitle={`By ${readingArticle?.author} (${readingArticle?.authorRole}) • ${readingArticle?.date} • ${readingArticle?.readTime}`}
        size="lg"
      >
        {readingArticle && (
          <div className="article-reader-content">
            <img
              src={readingArticle.image}
              alt={readingArticle.title}
              style={{ width: '100%', height: '280px', objectFit: 'cover', borderRadius: 'var(--radius-lg)', marginBottom: '1.5rem' }}
            />
            <p style={{ fontSize: '1.05rem', fontStyle: 'italic', color: 'var(--text-main)', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              {readingArticle.excerpt}
            </p>
            <div style={{ fontSize: '0.95rem', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
              {readingArticle.content.split('\n\n').map((para, i) => (
                <p key={i} style={{ marginBottom: '1.25rem' }}>
                  {para.replace(/###/g, '').trim()}
                </p>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1.5rem' }}>
              <Button variant="primary" size="md" onClick={() => setReadingArticle(null)}>
                Done Reading
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Blog;

