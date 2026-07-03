import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiUser, FiCalendar, FiClock } from 'react-icons/fi';

export default function BlogCard({ blog }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full">
      <div>
        {/* Cover Image & Tags */}
        <div className="relative aspect-[16/10] bg-slate-100 overflow-hidden">
          <img 
            src={blog.image} 
            alt={blog.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
            {blog.tags && blog.tags.slice(0, 2).map(tag => (
              <span 
                key={tag} 
                className="bg-navy-950/85 backdrop-blur-xs text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md shadow-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Content Info */}
        <div className="p-6 space-y-3">
          {/* Metadata */}
          <div className="flex items-center gap-4 text-[11px] text-slate-400 font-semibold uppercase tracking-wider">
            <span className="flex items-center gap-1"><FiCalendar /> {blog.date}</span>
            <span className="flex items-center gap-1"><FiClock /> {blog.readTime}</span>
          </div>

          <h3 className="text-lg font-bold text-navy-950 leading-snug group-hover:text-brand-650 transition-colors duration-300">
            <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
          </h3>

          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed line-clamp-3">
            {blog.excerpt}
          </p>
        </div>
      </div>

      {/* Author and Read More Action */}
      <div className="p-6 pt-0 mt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
          <div className="w-6 h-6 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center font-bold">
            <FiUser />
          </div>
          <span>{blog.author}</span>
        </div>
        
        <Link 
          to={`/blog/${blog.id}`}
          className="text-xs font-bold text-brand-650 hover:text-brand-750 flex items-center gap-1 transition-colors group"
        >
          Read Post <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

    </article>
  );
}
