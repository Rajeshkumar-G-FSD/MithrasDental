import React, { useState, useEffect } from 'react';
import { BLOGS } from '../data';
import { BlogArticle } from '../types';
import { BookOpen, Calendar, Clock, Smile, ThumbsUp, X, CheckSquare, Sparkles } from 'lucide-react';

export default function JournalSection() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [votes, setVotes] = useState<Record<string, { up: number; active: boolean }>>({});

  // Initialize simulated upvotes in local states on load
  useEffect(() => {
    const freshVotes: Record<string, { up: number; active: boolean }> = {};
    BLOGS.forEach((blog, idx) => {
      // Fetch from local state if persisted, otherwise set default seed
      const persisted = localStorage.getItem(`blog_vote_${blog.id}`);
      if (persisted) {
        freshVotes[blog.id] = JSON.parse(persisted);
      } else {
        freshVotes[blog.id] = { up: 18 + (idx * 14) + Math.floor(Math.random() * 5), active: false };
      }
    });
    setVotes(freshVotes);
  }, []);

  const handleVote = (blogId: string) => {
    const current = votes[blogId];
    if (!current) return;

    let updated;
    if (current.active) {
      // Undo vote
      updated = { up: current.up - 1, active: false };
    } else {
      // Apply vote
      updated = { up: current.up + 1, active: true };
    }

    const nextVotes = { ...votes, [blogId]: updated };
    setVotes(nextVotes);
    localStorage.setItem(`blog_vote_${blogId}`, JSON.stringify(updated));
  };

  // Generate extra physical teeth care recommendations inside blog view
  const getExtraClinicianTips = (category: string) => {
    switch (category.toLowerCase()) {
      case 'innovation':
        return [
          'Ask for digital previews of teeth restorations before committing.',
          'Request water-jet plaque scalers instead of purely metal drills if sensitive.',
          'Verify if laser sterilization diagnostics are available during therapy.'
        ];
      case 'guides':
        return [
          'Always keep clear aligners inside sterile vented pods during meals.',
          'Rinse mouth thoroughly with plain water before re-slotting polymer trays.',
          'Perform a soft-bristle dynamic slide brush three times per day.'
        ];
      case 'oral health':
        return [
          'Scrape plaque from deep tongue fibers once every single morning.',
          'Ensure dental flossing slides deep inside the gums pockets gently.',
          'Limit acidic beverage contacts to protect natural enamel minerals.'
        ];
      default:
        return [
          'Brush thoroughly twice each day using low-abrasive fluorides.',
          'Book clinical check-ups twice annually to preempt decay.',
          'Replace manual nylon toothbrushes once every three months.'
        ];
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F2A668] bg-[#F2A668]/15 px-3.5 py-1.5 rounded-full inline-block mb-3">
            Oral Health Intelligence
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
            Mithra's Patient Journal
          </h2>
          <p className="mt-4 text-sm text-gray-500 max-w-xl mx-auto">
            Practical guides to keep teeth white, evaluate clear aligners, and learn about comfort developments.
          </p>
        </div>

        {/* Blogs cards listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOGS.map((blog) => {
            const upvoteState = votes[blog.id] || { up: 12, active: false };
            
            return (
              <div 
                key={blog.id}
                className="bg-gray-150/40 rounded-3xl p-6 border border-gray-200/50 hover:border-gray-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category badging */}
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] font-bold text-[#E08A44] bg-[#F2A668]/15 tracking-wider px-3 py-1 rounded-full uppercase">
                      {blog.category}
                    </span>
                    <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {blog.readTime}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-gray-950 mb-3 line-clamp-2 leading-snug">
                    {blog.title}
                  </h3>

                  <p className="text-xs text-gray-600 leading-relaxed mb-6 line-clamp-3">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Bottom line action triggers */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-200/50">
                  <span className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {blog.date}
                  </span>

                  <div className="flex items-center gap-3">
                    {/* Upvote buttons */}
                    <button
                      id={`v-btn-${blog.id}`}
                      onClick={() => handleVote(blog.id)}
                      className={`flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border transition-colors focus:outline-none cursor-pointer ${
                        upvoteState.active 
                          ? 'bg-brand/10 border-brand text-brand-dark font-bold' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-500'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${upvoteState.active ? 'fill-current' : ''}`} />
                      <span>{upvoteState.up}</span>
                    </button>

                    <button
                      id={`r-btn-${blog.id}`}
                      onClick={() => setSelectedArticle(blog)}
                      className="text-xs font-bold text-gray-700 hover:text-brand flex items-center gap-0.5 focus:outline-none cursor-pointer p-1"
                    >
                      Read <span className="text-xs">→</span>
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* ================= BLOG DETAILS OVERLAY MODAL ================= */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-[#1b2c35] text-white p-5 pl-6 relative">
              <button
                id="blog-btn-close"
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-1.5 rounded-full transition-colors focus:outline-none cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="text-[10px] font-bold text-[#F2A668] bg-brand/10 border border-brand/20 px-3 py-1 rounded-full uppercase tracking-wider mb-2 inline-block">
                {selectedArticle.category}
              </span>
              <h3 className="font-serif text-lg sm:text-2xl font-bold font-serif leading-snug">
                {selectedArticle.title}
              </h3>
              <div className="flex items-center gap-4 mt-3 text-xs text-white/70">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-brand" /> {selectedArticle.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-brand" /> {selectedArticle.readTime}</span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-[#fcfcfc]">
              
              {/* Primary content parsing */}
              <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line font-sans">
                {selectedArticle.content}
              </div>

              {/* Patient Education tips sidebar */}
              <div className="bg-brand/5 border border-brand/20 p-5 rounded-2xl">
                <div className="flex items-center gap-2 mb-3 text-brand-dark">
                  <Sparkles className="w-5 h-5" />
                  <h5 className="font-serif font-bold text-gray-900 text-sm">
                    Recommended Patient Protocol
                  </h5>
                </div>
                <ul className="space-y-2">
                  {getExtraClinicianTips(selectedArticle.category).map((tip, t) => (
                    <li key={t} className="flex items-start gap-2.5 text-xs text-gray-600">
                      <span className="text-[#E08A44] font-bold mt-0.5">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Footer triggers */}
            <div className="border-t border-gray-100 p-4 bg-white flex items-center justify-between">
              <span className="text-[11px] text-gray-400 font-bold flex items-center gap-1">
                <Smile className="w-3.5 h-3.5 text-brand" />
                Authored by Mithra's Clinical Directors
              </span>
              <button
                id="blog-btn-close-bottom"
                onClick={() => setSelectedArticle(null)}
                className="bg-gray-150 hover:bg-gray-200 text-gray-700 font-bold text-xs uppercase px-5 py-2.5 rounded-xl transition-all focus:outline-none cursor-pointer"
              >
                Close parameters
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
