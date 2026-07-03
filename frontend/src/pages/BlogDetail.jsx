import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getBlogById, getBlogs } from '../api';
import { FiCalendar, FiClock, FiUser, FiArrowLeft, FiTag } from 'react-icons/fi';
import { trackBlogDetailView, trackBlogScrollDepth } from '../utils/analytics';

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        setLoading(true);
        const data = await getBlogById(id);
        setBlog(data);
        
        // Fetch recent blogs for the sidebar
        const allBlogs = await getBlogs();
        setRecentBlogs(allBlogs.filter(b => b.id !== id).slice(0, 3));
        
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch article details.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogData();
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!blog) return;

    // Track the initial blog details view on load
    trackBlogDetailView(blog);

    // Track scroll depth milestones (25%, 50%, 75%, 100%)
    const firedDepths = { 25: false, 50: false, 75: false, 100: false };

    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // Handle edge case where window height equals document height
      if (docHeight <= windowHeight) {
        // Instant 100% read
        [25, 50, 75, 100].forEach(depth => {
          if (!firedDepths[depth]) {
            firedDepths[depth] = true;
            trackBlogScrollDepth(blog, depth);
          }
        });
        return;
      }

      // Calculate scroll progress percentage (cap at 100)
      const scrollPercent = Math.min(
        Math.round(((scrollTop + windowHeight) / docHeight) * 100),
        100
      );

      // Check thresholds
      [25, 50, 75, 100].forEach(depth => {
        if (scrollPercent >= depth && !firedDepths[depth]) {
          firedDepths[depth] = true;
          trackBlogScrollDepth(blog, depth);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    
    // Call once immediately to check if already scrolled or page height is small
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [blog]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium text-sm">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-premium text-center max-w-md w-full">
          <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-2xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-navy-950 mb-2">Article Not Found</h2>
          <p className="text-slate-500 text-sm mb-6">{error || "The blog post you are looking for does not exist."}</p>
          <Link to="/blog" className="btn-primary py-2.5 px-6 text-sm">Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link 
          to="/blog" 
          className="inline-flex items-center gap-2 text-sm font-semibold text-brand-650 hover:text-brand-700 mb-8 transition-colors"
        >
          <FiArrowLeft /> Back to Articles
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Main Article Content */}
          <article className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl shadow-premium overflow-hidden">
            
            {/* Cover Image */}
            <div className="w-full aspect-[21/9] bg-slate-150 relative">
              <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
            </div>

            {/* Content Container */}
            <div className="p-6 md:p-10 space-y-6">
              
              {/* Meta information */}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-100 pb-5">
                <span className="flex items-center gap-1.5"><FiUser className="text-brand-500" /> By {blog.author}</span>
                <span className="flex items-center gap-1.5"><FiCalendar className="text-brand-500" /> {blog.date}</span>
                <span className="flex items-center gap-1.5"><FiClock className="text-brand-500" /> {blog.readTime}</span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-navy-950 tracking-tight leading-tight">
                {blog.title}
              </h1>

              {/* Excerpt */}
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed border-l-4 border-brand-500 pl-4 py-1.5 bg-slate-50 rounded-r-xl">
                {blog.excerpt}
              </p>

              {/* Rich Body Content */}
              <div 
                className="blog-content pt-4"
                dangerouslySetInnerHTML={{ __html: blog.content }}
              />

              {/* Tags block */}
              {blog.tags && (
                <div className="pt-8 border-t border-slate-100 flex items-center gap-2 flex-wrap">
                  <FiTag className="text-slate-450" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mr-2">Tags:</span>
                  {blog.tags.map(tag => (
                    <span 
                      key={tag}
                      className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-navy-700 text-xs font-semibold rounded-lg transition-colors"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

            </div>
          </article>

          {/* Sidebar Recommendation Column */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* Recent Articles Card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-premium space-y-6">
              <h3 className="font-bold text-navy-950 text-lg border-b border-slate-100 pb-3">Related Articles</h3>
              
              <div className="space-y-6">
                {recentBlogs.map(post => (
                  <div key={post.id} className="flex gap-4 group">
                    <div className="w-20 h-16 rounded-xl bg-slate-100 overflow-hidden flex-shrink-0">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-350" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-navy-950 leading-snug line-clamp-2 hover:text-brand-600 transition-colors">
                        <Link to={`/blog/${post.id}`}>{post.title}</Link>
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-semibold uppercase">
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA block */}
            <div className="bg-gradient-to-b from-navy-900 to-navy-950 rounded-3xl p-6 text-white shadow-lg space-y-4">
              <h3 className="font-bold text-lg leading-tight">Suffering from Muscle or Joint Pain?</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Book a consultation with our experienced surgeons at the nearest OrthoNow branch today.
              </p>
              <Link 
                to="/book-appointment" 
                className="btn-primary w-full py-2.5 text-xs text-center block"
              >
                Book Appointment Online
              </Link>
            </div>

          </aside>

        </div>
      </div>
    </div>
  );
}
