import React, { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, MessageSquarePlus, Send, Star } from 'lucide-react';
import { ClientReview, PROCESS_STEPS } from '../data/studioData';
import { useStudioStore } from '../context/StudioStoreContext';
import { WhatsAppSolidIcon } from './Icons';
import { Reveal } from './Reveal';

export const ProcessAndTestimonials: React.FC = () => {
  const { reviews, packages, addReview, buildWhatsAppLink } = useStudioStore();
  const [author, setAuthor] = useState('');
  const [business, setBusiness] = useState('');
  const [projectType, setProjectType] = useState(packages[1]?.name || 'Standard Plan');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [lastSubmitted, setLastSubmitted] = useState<ClientReview | null>(null);
  const [showAllReviews, setShowAllReviews] = useState(false);

  const visibleReviews = showAllReviews ? reviews : reviews.slice(0, 2);
  const hiddenCount = Math.max(0, reviews.length - 2);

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
    <section
      id="testimonials"
      className="py-16 sm:py-24 bg-black text-white border-b border-white/10 scroll-mt-16"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* How It Works — Styled with circular #2D7DFF badges matching reference bottom panel */}
        <div>
          <Reveal className="max-w-2xl space-y-2.5 mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
              Process
            </p>
            <h2 className="font-display font-extrabold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] text-balance">
              From Idea to Live Website in 3 Steps
            </h2>
            <div className="w-16 h-[2px] bg-[#2D7DFF]" />
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed pt-1">
              No complicated process or endless delays—we handle design, mobile optimization, and
              WhatsApp setup smoothly.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROCESS_STEPS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 100} className="flex">
              <div
                className="w-full bg-[#0A0A0A] border border-white/10 hover:border-[#2D7DFF]/55 rounded-2xl p-6 sm:p-7 space-y-4 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-10 h-10 rounded-full bg-[#2D7DFF] text-white font-display text-sm font-bold flex items-center justify-center tabular-nums">
                  {item.step}
                </div>
                <h3 className="font-display font-bold text-lg text-white">{item.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{item.description}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Real Client Review Submission Section (No fake reviews) */}
        <div className="pt-14 border-t border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left: Heading + Submitted Reviews (or honest empty state) */}
            <Reveal direction="left" className="lg:col-span-6 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#2D7DFF] uppercase">
                  Testimonials
                </p>
                <h2 className="font-display font-extrabold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] text-balance">
                  Client Reviews
                </h2>
                <div className="w-16 h-[2px] bg-[#2D7DFF]" />
                <p className="text-neutral-400 text-sm sm:text-base leading-relaxed pt-1">
                  Client feedback from our recent website projects. Worked with us? Share your
                  experience using the form.
                </p>
              </div>

              {reviews.length === 0 ? (
                <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#2D7DFF]/15 border border-[#2D7DFF]/30 text-[#2D7DFF] flex items-center justify-center">
                    <MessageSquarePlus className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-white">No reviews yet</h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    Be the first client to share your honest experience with your website design,
                    delivery time, and WhatsApp support.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {visibleReviews.map((item) => (
                    <figure
                      key={item.id}
                      className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 space-y-3.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div
                          className="flex items-center gap-0.5"
                          aria-label={`${item.rating} out of 5 stars`}
                        >
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-4 h-4 ${
                                star <= item.rating
                                  ? 'fill-[#2D7DFF] text-[#2D7DFF]'
                                  : 'text-white/15'
                              }`}
                            />
                          ))}
                        </div>
                        {item.createdAt && (
                          <span className="text-xs text-neutral-500 tabular-nums">
                            {item.createdAt}
                          </span>
                        )}
                      </div>

                      <blockquote className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed">
                        {item.comment}
                      </blockquote>

                      <figcaption className="pt-3 border-t border-white/10 text-xs text-neutral-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="font-display font-bold text-sm text-white">
                          {item.author}
                        </span>
                        {item.business && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.business}</span>
                          </>
                        )}
                      </figcaption>
                    </figure>
                  ))}

                  {hiddenCount > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowAllReviews((prev) => !prev)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#0A0A0A] hover:bg-[#2D7DFF]/15 border border-white/15 hover:border-[#2D7DFF] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      {showAllReviews ? (
                        <>
                          <ChevronUp className="w-4 h-4 text-[#2D7DFF]" />
                          <span>Show Less Reviews</span>
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4 text-[#2D7DFF]" />
                          <span>View All Reviews ({reviews.length})</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              )}
            </Reveal>

            {/* Right: Dark Leave a Review Form */}
            <Reveal direction="right" delay={120} className="lg:col-span-6 bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 sm:p-8">
              <div className="space-y-1.5 mb-6">
                <h3 className="font-display font-bold text-xl text-white">Write a Review</h3>
                <p className="text-sm text-neutral-400">
                  Rate your experience and send your feedback directly to our studio.
                </p>
              </div>

              {lastSubmitted && (
                <div className="mb-6 p-4 rounded-xl bg-[#2D7DFF]/12 border border-[#2D7DFF]/35 space-y-3">
                  <div className="flex items-start gap-2.5 text-sm text-neutral-200">
                    <CheckCircle2 className="w-5 h-5 text-[#2D7DFF] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Thank you for your review!</p>
                      <p className="text-xs text-neutral-300 mt-0.5">
                        You can also send it directly on WhatsApp so we can feature it officially.
                      </p>
                    </div>
                  </div>
                  <a
                    href={buildWhatsAppLink(buildReviewWhatsAppText(lastSubmitted))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-xs font-semibold transition-colors"
                  >
                    <WhatsAppSolidIcon className="w-3.5 h-3.5 shrink-0" />
                    <span>Send Review on WhatsApp</span>
                  </a>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-sm font-medium text-neutral-200">Your Rating</label>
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
                          className="p-1.5 rounded-md hover:bg-white/10 transition-colors cursor-pointer"
                        >
                          <Star
                            className={`w-6 h-6 transition-colors ${
                              active ? 'fill-[#2D7DFF] text-[#2D7DFF]' : 'text-white/20'
                            }`}
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs font-medium text-neutral-400 tabular-nums">
                      {rating}/5
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="review-author"
                      className="block text-sm font-medium text-neutral-200"
                    >
                      Your Name <span className="text-[#2D7DFF]">*</span>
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
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="review-business"
                      className="block text-sm font-medium text-neutral-200"
                    >
                      Business / School (Optional)
                    </label>
                    <input
                      id="review-business"
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Your business name"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="review-project"
                    className="block text-sm font-medium text-neutral-200"
                  >
                    Website Type
                  </label>
                  <select
                    id="review-project"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white text-sm focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                  >
                    {packages.map((pkg) => (
                      <option key={pkg.id} value={pkg.name} className="bg-black text-white">
                        {pkg.name}
                      </option>
                    ))}
                    <option value="Custom Website" className="bg-black text-white">
                      Custom Website
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="review-comment"
                    className="block text-sm font-medium text-neutral-200"
                  >
                    Your Review <span className="text-[#2D7DFF]">*</span>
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
                    className="w-full px-3.5 py-2.5 rounded-lg bg-black border border-white/15 text-white placeholder:text-neutral-500 text-sm resize-y focus:border-[#2D7DFF] focus:outline-none focus:ring-1 focus:ring-[#2D7DFF]"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2D7DFF] hover:bg-[#1B66E0] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Submit Review</span>
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
