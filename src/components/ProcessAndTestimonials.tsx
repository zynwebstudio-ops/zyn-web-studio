import React, { useState } from 'react';
import { Star, CheckCircle2, MessageSquarePlus, Send } from 'lucide-react';
import {
  ClientReview,
  PROCESS_STEPS,
} from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { WhatsAppSolidIcon } from './Icons';

export const ProcessAndTestimonials: React.FC = () => {
  const { reviews, packages, addReview, buildWhatsAppLink } = useStudioStore();
  const [author, setAuthor] = useState('');
  const [business, setBusiness] = useState('');
  const [projectType, setProjectType] = useState(packages[1]?.name || 'Business Website');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<ClientReview | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!author.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!comment.trim()) {
      setError('Please write a short review about your experience.');
      return;
    }

    const newReview = addReview({
      author: author.trim(),
      business: business.trim() || undefined,
      projectType,
      rating,
      comment: comment.trim(),
    });
    setLastSubmitted(newReview);
    setAuthor('');
    setBusiness('');
    setRating(5);
    setComment('');
    setError('');
  };

  const buildReviewWhatsAppText = (review: ClientReview) =>
    `Assalam-o-Alaikum ZYN WEB STUDIO! Here is my review:\n` +
    `Name: ${review.author}\n` +
    (review.business ? `Business: ${review.business}\n` : '') +
    `Project: ${review.projectType}\n` +
    `Rating: ${review.rating}/5 Stars\n` +
    `Review: ${review.comment}`;

  return (
    <section id="testimonials" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-slate-200">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* How It Works */}
        <div>
          <div className="max-w-2xl space-y-2.5 mb-10">
            <h2
              className="font-display font-bold text-slate-900 tracking-tight"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
            >
              From Idea to Live Website in 3 Steps
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              No complicated process or endless delays—we handle design, mobile optimization, and
              WhatsApp setup smoothly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <div className="font-display text-sm font-bold text-[#0080F6] tabular-nums">
                  {item.step}.
                </div>
                <h3 className="font-display font-bold text-lg text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Real Client Review Submission Section (No fake reviews) */}
        <div className="pt-14 border-t border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Heading + Submitted Reviews (or honest empty state) */}
            <div className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5">
                <h2
                  className="font-display font-bold text-slate-900 tracking-tight"
                  style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', textWrap: 'balance' }}
                >
                  Client Reviews
                </h2>
                <p className="text-slate-600 text-base leading-relaxed">
                  We do not publish fake reviews. Worked with ZYN WEB STUDIO? Share your honest
                  feedback using the review form.
                </p>
              </div>

              {reviews.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-2xl p-8 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#0080F6]/10 text-[#0080F6] flex items-center justify-center">
                    <MessageSquarePlus className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-slate-900">
                    No reviews yet
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Be the first client to share your honest experience with your website design,
                    delivery time, and WhatsApp support.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {reviews.map((item) => (
                    <figure
                      key={item.id}
                      className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-0.5" aria-label={`${item.rating} out of 5 stars`}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= item.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-slate-200'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-slate-500 tabular-nums">{item.createdAt}</span>
                      </div>

                      <blockquote className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                        “{item.comment}”
                      </blockquote>

                      <figcaption className="pt-3 border-t border-slate-100 text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-display font-bold text-sm text-slate-900">
                          {item.author}
                        </span>
                        {item.business && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.business}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="text-[#0080F6] font-medium">{item.projectType}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>

            {/* Right: Leave a Review Form */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <div className="space-y-1.5 mb-6">
                <h3 className="font-display font-bold text-xl text-slate-900">Write a Review</h3>
                <p className="text-sm text-slate-600">
                  Rate your experience and send your feedback directly to our studio.
                </p>
              </div>

              {lastSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-[#22C55E]/10 border border-[#22C55E]/25 space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-slate-800">
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900">Thank you for your review!</p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        You can also send it directly on WhatsApp so we can feature it officially.
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildWhatsAppLink(buildReviewWhatsAppText(lastSubmitted))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#22C55E] hover:bg-[#16A34A] text-white text-xs font-semibold transition-colors"
                  >
                    <WhatsAppSolidIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Send Review on WhatsApp</span>
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-slate-800">Your Rating</label>
                  <div className="flex items-center gap-1" role="radiogroup" aria-label="Star rating">
                    {[1, 2, 3, 4, 5].map((value) => {
                      const active = value <= (hoverRating || rating);
                      return (
                        <button
                          key={value}
                          type="button"
                          role="radio"
                          aria-checked={rating === value}
                          aria-label={`${value} star${value > 1 ? 's' : ''}`}
                          onClick={() => setRating(value)}
                          onMouseEnter={() => setHoverRating(value)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="p-1.5 rounded-md hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              active ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-medium text-slate-500 tabular-nums">
                      {rating}/5
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="review-author"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Your Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="review-author"
                      type="text"
                      value={author}
                      onChange={(e) => {
                        setAuthor(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter your name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="review-business"
                      className="block text-sm font-medium text-slate-800"
                    >
                      Business / School (Optional)
                    </label>
                    <input
                      id="review-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Your business name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="review-project"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Website Type
                  </label>
                  <select
                    id="review-project"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 text-sm focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                  >
                    {packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.name}>
                        {pkg.name}
                      </option>
                    ))}
                    <option value="Custom Website">Custom Website</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="review-comment"
                    className="block text-sm font-medium text-slate-800"
                  >
                    Your Review <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="review-comment"
                    rows={4}
                    value={comment}
                    onChange={(e) => {
                      setComment(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Share your honest experience with ZYN WEB STUDIO..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 placeholder:text-slate-400 text-sm resize-y focus:border-[#0080F6] focus:outline-none focus:ring-2 focus:ring-[#0080F6]/20"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-600">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#0080F6] hover:bg-[#006AD1] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Submit Review</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
