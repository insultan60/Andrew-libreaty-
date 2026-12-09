import type { Metadata } from "next";
import { ArrowRight } from "../components/icons";
import BlogList from "./BlogList";
import NewsletterForm from "./NewsletterForm";
import { ALL, FEATURED, POSTS } from "./posts";

const ClockIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

export const metadata: Metadata = {
  title: "The Liberty Journal — Andrew Liberty Team | Studio City & LA Real Estate Insights",
  description:
    "Market perspective, delivered with clarity — strategic insights on Studio City and Los Angeles real estate: neighborhoods, timing, and the decisions that matter.",
  alternates: { canonical: "/blog" },
};


export default function BlogPage() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="bl-hero">
        <div className="container bl-hero-inner">
          <div>
            <p className="eyebrow">The Liberty Brief</p>
            <h1 className="bl-hero-title">Market Perspective, Delivered with Clarity</h1>
            <p className="bl-hero-sub">
              Strategic insights on Studio City and LA real estate — neighborhoods, pricing, and the moves that matter.
            </p>
          </div>
          <div className="bl-hero-stat">
            <b>{ALL.length}</b>
            <span>{ALL.length === 1 ? "Article" : "Articles"}</span>
          </div>
        </div>
      </section>

      {/* ============ FEATURED ============ */}
      <section className="bl-featured">
        <div className="container">
          <a className="bl-featured-card" href={`/blog/${FEATURED.slug}`} aria-label={FEATURED.title}>
            <div className="bl-featured-media">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={FEATURED.img} alt="" loading="eager" />
            </div>
            <div className="bl-featured-body">
              <div className="bl-featured-cat">
                <span className="bl-cat">{FEATURED.category}</span>
                <span className="bl-dot" />
                <span className="date">{FEATURED.date}</span>
              </div>
              <h2 className="bl-featured-title">{FEATURED.title}</h2>
              <p className="bl-featured-excerpt">{FEATURED.excerpt}</p>
              <div className="bl-featured-foot">
                <span className="bl-readmeta">
                  <ClockIcon />
                  {FEATURED.read}
                </span>
                <span className="bl-readmore">
                  Read Article
                  <ArrowRight />
                </span>
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* ============ FILTER + GRID ============ */}
      {/* Skipped entirely while the featured article is the only one. Rendering
          it would put category tabs and "No articles in this category yet"
          directly beneath the single article the page just showed. */}
      {POSTS.length > 0 ? <BlogList posts={POSTS} /> : null}

      {/* ============ NEWSLETTER ============ */}
      <section className="bl-news-wrap">
        <div className="container">
          <div className="bl-news">
            <div>
              <p className="eyebrow">Newsletter</p>
              <h2>The Liberty Brief</h2>
              <p>
                Market perspective, smart analysis, and opportunities — delivered with clarity.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}
