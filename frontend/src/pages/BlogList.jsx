import React, { useState, useEffect } from 'react';
import { getBlogs } from '../api';
import BlogCard from '../components/BlogCard';
import { FiBookOpen, FiSearch } from 'react-icons/fi';
import { trackBlogListView } from '../utils/analytics';

export default function BlogList() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const data = await getBlogs();
        setBlogs(data);
        setError(null);
      } catch (err) {
        setError(err.message || 'Failed to fetch blogs.');
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  // Extract unique tags
  const allTags = ['All', ...new Set(blogs.flatMap(blog => blog.tags || []))];

  const filteredBlogs = blogs.filter(blog => {
    const matchesTag = selectedTag === 'All' || (blog.tags && blog.tags.includes(selectedTag));
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  // Track blog list view whenever loading finishes, or when filters/searches change
  useEffect(() => {
    if (!loading) {
      trackBlogListView({
        totalArticles: filteredBlogs.length,
        selectedTag,
        searchQuery
      });
    }
  }, [loading, selectedTag, searchQuery, filteredBlogs.length]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 border-4 border-brand-200 border-t-brand-600 rounded-full animate-spin"></div>
          <p className="text-slate-500 font-medium text-sm">Loading articles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-50 border border-brand-100 text-brand-700 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm">
            <FiBookOpen /> Orthopaedic Health Resources
          </div>
          <h1 className="text-4xl font-extrabold text-navy-950 tracking-tight leading-none">
            OrthoNow Knowledge Center
          </h1>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
            Read medical insights, recovery guidelines, joint health tips, and sports medicine columns compiled by our senior consultant doctors.
          </p>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6 mb-10 shadow-premium flex flex-col lg:flex-row gap-6 justify-between items-center">
          {/* Tags Pills */}
          <div className="w-full lg:w-auto">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">Topics</span>
            <div className="flex flex-wrap gap-2">
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                    selectedTag === tag 
                      ? 'bg-brand-600 text-white shadow-md' 
                      : 'bg-slate-50 hover:bg-slate-100 text-navy-700 border border-slate-200/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Search bar */}
          <div className="relative w-full lg:w-80">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2.5">Search Articles</span>
            <div className="relative">
              <input
                type="text"
                placeholder="Search back pain, knee..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-base" />
            </div>
          </div>
        </div>

        {/* Blog cards grid */}
        {filteredBlogs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map(blog => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white border border-dashed border-slate-200 rounded-3xl">
            <p className="text-slate-500 text-sm">No articles matched your search or tag selection.</p>
            <button 
              onClick={() => { setSelectedTag('All'); setSearchQuery(''); }}
              className="text-brand-600 font-bold text-sm mt-2 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
