
import { useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Clock,
  Flame,
  Heart,
  Lightbulb,
  Link2,
  Mail,
  PartyPopper,
  Palette,
  Search,
  Send,
  Sparkles,
  Wallet,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Blogs.css";

/* ==========================================
   BLOG CATEGORIES
========================================== */

const categories = [
  { name: "Planning Tips", icon: ClipboardList },
  { name: "Real Events", icon: Heart },
  { name: "Decor Ideas", icon: Palette },
  { name: "Budget & Vendors", icon: Wallet },
  { name: "Birthdays & Parties", icon: PartyPopper },
  { name: "Corporate Events", icon: Building2 },
];

/* ==========================================
   BLOG POSTS
========================================== */

const posts = [
  {
    slug: "plan-a-dream-wedding",
    title: "How to Plan a Dream Wedding Step by Step",
    category: "Planning Tips",
    date: "20 Dec 2026",
    readTime: "5 min read",
    image: "/Golden-Hour Garden Wedding Ceremony.png",
    excerpt:
      "A simple planning guide to help you plan stress-free and enjoy your big day to the fullest.",
    body: [
      "Start with the date and the guest count. Almost every other decision, from the venue to the caterer, depends on these two things, so settle them first.",
      "Then work backwards. Book the venue and the main vendors early, shortlist decor and photography next, and leave the final details, such as seating and playlists, for the last few weeks.",
      "Keep one shared checklist for the family and planner so everyone knows what is done and what is pending.",
    ],
  },
  {
    slug: "wedding-decor-trends",
    title: "Wedding Decor Trends You Will Love",
    category: "Decor Ideas",
    date: "17 Dec 2026",
    readTime: "4 min read",
    image: "/Luxurious Ivory Floral Wedding Stage.png",
    excerpt:
      "Explore stage, floral and lighting ideas that give a timeless and elegant look.",
    body: [
      "A clear theme makes every choice easier. Pick two or three colours and a mood, such as floral, rustic or modern, and let the stage, lighting and table setups follow it.",
      "Spend on the areas guests see most: the entrance, the stage and the photo spots. Fresh flowers and warm lighting can lift a space without a large budget.",
    ],
  },
  {
    slug: "garden-wedding-story",
    title: "A Golden Garden Wedding to Remember",
    category: "Real Events",
    date: "14 Dec 2026",
    readTime: "6 min read",
    image: "/Opulent Indian Garden Wedding Mandap.png",
    excerpt:
      "Step inside a garden mandap setup filled with warmth, tradition and elegance.",
    body: [
      "Open-air ceremonies work best when the timing follows the light. Planning the mandap, seating and aisle around the golden hour makes every photo look better.",
      "Plan a covered backup area and keep guests comfortable with shade, water and seating, so the day stays relaxed whatever the weather.",
    ],
  },
  {
    slug: "stage-decor-ideas",
    title: "Top Stage Decor Ideas for Your Celebration",
    category: "Decor Ideas",
    date: "12 Dec 2026",
    readTime: "4 min read",
    image: "/Lavish Red and Gold Wedding Stage.png",
    excerpt:
      "Backdrops, florals and lighting ideas for a stage that guests remember.",
    body: [
      "Start with the backdrop. A strong focal point, such as a floral wall or draped fabric, does most of the work.",
      "Add lighting last. Warm lights and a few spotlights make the colours richer and help in photos and video.",
    ],
  },
  {
    slug: "choose-the-right-venue",
    title: "How to Choose the Right Venue",
    category: "Planning Tips",
    date: "10 Dec 2026",
    readTime: "5 min read",
    image: "/Waterfront Romance Under a Floral Canopy.png",
    excerpt:
      "What to check on guest capacity, location, parking and rules before you book.",
    body: [
      "List what you need first: guest count, indoor and outdoor space, parking and rooms for family. Then shortlist venues that fit.",
      "Visit before you book, ask what is included, and check rules for decor, music and timings.",
    ],
  },
  {
    slug: "budget-smart-tips",
    title: "Budget Smart: Tips to Save on Your Event",
    category: "Budget & Vendors",
    date: "8 Dec 2026",
    readTime: "4 min read",
    image: "/Golden Wedding Buffet Under Crystal Lights.png",
    excerpt:
      "Spend on what guests notice most and compare quotes the right way.",
    body: [
      "Set a total budget and split it by category before you talk to vendors. Keep a small reserve for extras.",
      "Compare quotes on what is included, not just the total, and keep all details and payment terms in writing.",
    ],
  },
  {
    slug: "birthday-party-ideas",
    title: "Birthday Party Ideas for Every Age",
    category: "Birthdays & Parties",
    date: "5 Dec 2026",
    readTime: "5 min read",
    image: "/Joyful Birthday Cake Celebration.png",
    excerpt:
      "From themed kids' parties to surprise setups for milestone birthdays.",
    body: [
      "For children, a simple theme with a few activities usually works better than a packed schedule.",
      "For milestone birthdays, think about what the person enjoys: a surprise dinner, a small gathering with music, or a family get-together.",
    ],
  },
  {
    slug: "corporate-event-basics",
    title: "Planning a Corporate Event That Runs Smoothly",
    category: "Corporate Events",
    date: "3 Dec 2026",
    readTime: "6 min read",
    image: "/Corporate Summit Networking Reception.png",
    excerpt:
      "Stage, sound, schedule and people: the basics of a well-run company event.",
    body: [
      "Define the purpose first, whether it is a launch, a conference or an annual day. This decides the venue and the format.",
      "Plan the stage, sound and lighting early, brief the host, and have someone responsible for the timeline on the day.",
    ],
  },
  {
    slug: "questions-for-vendors",
    title: "Questions to Ask Before You Hire a Vendor",
    category: "Budget & Vendors",
    date: "1 Dec 2026",
    readTime: "4 min read",
    image: "/Elegant Banquet Table Inspection.png",
    excerpt:
      "Six questions that help you compare vendors fairly and avoid surprises later.",
    body: [
      "Ask if the vendor is free on your date, and whether they have handled events like yours. Ask to see recent work.",
      "Make sure you know what the quote includes, who will be on site, and what the payment and cancellation terms are.",
    ],
  },
  {
    slug: "sangeet-night-ideas",
    title: "Sangeet Night Ideas to Make It Unforgettable",
    category: "Real Events",
    date: "28 Nov 2026",
    readTime: "5 min read",
    image: "/Glittering Indian Wedding Dance Stage.png",
    excerpt:
      "Stage, lights, performances and flow for a sangeet everyone enjoys.",
    body: [
      "Plan the order of performances and keep each one short, so the energy stays high.",
      "Check the sound and lighting before guests arrive, and keep a host ready to link one act to the next.",
    ],
  },
];

/* ==========================================
   HERO CONTENT
========================================== */

const heroPoints = [
  [BookOpen, "Expert Advice"],
  [Heart, "Real Events"],
  [Sparkles, "Latest Trends"],
  [ClipboardList, "Planning Guides"],
];

const collage = [
  ["Real Event Stories", "/Golden Mandap Wedding Ceremony.png"],
  ["Decor Inspiration", "/Lavish Nighttime Wedding Canopy.png"],
  ["Planning Tips", "/Joyful Newlywed Entrance at Reception.png"],
];

const topStories = posts.slice(0, 6);
const trending = posts.slice(5, 10);
const latest = posts.slice(-4);

/* ==========================================
   REUSABLE BLOG CARD
   Reference image style:
   Image -> Category -> Title -> Underline
   -> Description -> Reading time / Read Article
========================================== */

function BlogCard({ p, small, onOpen }) {
  return (
    <button
      type="button"
      className={`bc-card ${small ? "small" : ""}`}
      onClick={() => onOpen(p.slug)}
      aria-label={`Read article: ${p.title}`}
    >
      {/* Blog Image */}
      <span className="bc-img">
        <img
          src={p.image}
          alt={p.title}
          loading="lazy"
        />
      </span>

      {/* Blog Content */}
      <span className="bc-body">

        {/* Category Badge */}
        <span className="bc-category">
          <Camera size={14} strokeWidth={2.3} />
          {p.category}
        </span>

        {/* Blog Title */}
        <span className="bc-title">
          {p.title}
        </span>

        {/* Gradient Underline */}
        <span className="bc-rule" />

        {/* Blog Description */}
        <span className="bc-description">
          {p.excerpt}
        </span>

        {/* Card Footer */}
        <span className="bc-foot">

          <span className="bc-reading-time">
            <Clock size={15} />
            {p.readTime || "5 min read"}
          </span>

          <span className="bc-read">
            Read Article
            <ArrowRight size={16} />
          </span>

        </span>
      </span>
    </button>
  );
}

/* ==========================================
   MAIN BLOGS COMPONENT
========================================== */

export default function Blogs() {
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [searchParams, setSearchParams] = useSearchParams();

  const active = searchParams.get("post");

  const setActive = (slug) =>
    setSearchParams(slug ? { post: slug } : {});

  const [showAll, setShowAll] = useState(false);
  const [copied, setCopied] = useState(false);
  const [scrollTick, setScrollTick] = useState(0);

  const listRef = useRef(null);

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    document.title = "Blog | Event Planning Tips and Ideas | HarEvent";
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [active]);

  /* Filtering */

  const filtering =
    filter !== "All" || query.trim() !== "" || showAll;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();

    return posts.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (!q ||
          `${p.title} ${p.excerpt} ${p.category}`
            .toLowerCase()
            .includes(q))
    );
  }, [filter, query]);

  /* Active article */

  const post = posts.find((p) => p.slug === active);

  const open = (slug) => setActive(slug);

  /* View all blogs */

  const showAllBlogs = () => {
    setFilter("All");
    setQuery("");
    setShowAll(true);
    setScrollTick((t) => t + 1);
  };

  useEffect(() => {
    if (scrollTick) {
      listRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [scrollTick]);

  /* Previous and next article */

  const idx = post
    ? posts.findIndex((p) => p.slug === post.slug)
    : -1;

  const prevPost = idx > 0 ? posts[idx - 1] : null;

  const nextPost =
    idx >= 0 && idx < posts.length - 1
      ? posts[idx + 1]
      : null;

  /* Related articles */

  const related = post
    ? posts
        .filter((p) => p.slug !== post.slug)
        .sort(
          (a, b) =>
            Number(b.category === post.category) -
            Number(a.category === post.category)
        )
    : [];

  const takeaways = post
    ? post.body.map((t) => t.split(/(?<=[.!?])\s/)[0])
    : [];

  /* Reading progress */

  useEffect(() => {
    if (!post) return undefined;

    const onScroll = () => {
      const h =
        document.documentElement.scrollHeight -
        window.innerHeight;

      setProgress(
        h > 0
          ? Math.min(100, (window.scrollY / h) * 100)
          : 0
      );
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", onScroll);
  }, [post]);

  /* Copy article link */

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${window.location.pathname}?post=${post.slug}`
      );

      setCopied(true);

      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard not available */
    }
  };

  /* Category navigation */

  const goCategory = (name) => {
    setActive(null);
    setFilter(name);
    setShowAll(false);
  };

  /* Reset filters */

  const reset = () => {
    setFilter("All");
    setQuery("");
    setShowAll(false);
  };

  /* ==========================================
     PAGE UI
  ========================================== */

  return (
    <>
      <Navbar />

      <main className="bl-page">

        {post ? (

          /* ==================================
             SIMPLE BLOG REDIRECT PAGE
             Back button + image + blog heading only
          ================================== */

          <section className="bl-wrap bl-only">
            <button
              type="button"
              className="bl-back bl-only-back"
              onClick={() => setActive(null)}
            >
              <ArrowLeft size={17} />
              Back
            </button>

            <article className="bl-only-card">
              <img
                src={post.image}
                alt={post.title}
              />
              <h1>{post.title}</h1>
            </article>
          </section>

        ) : (


          /* ==================================
             BLOG LISTING PAGE
          ================================== */

          <>

            {/* HERO SECTION */}

            <section className="bl-hero">

              <div className="bl-wrap bl-hero-grid">

                <div>

                  <h1>
                    Event Ideas{" "}
                    <span>That Inspire</span>{" "}
                    Unforgettable Moments
                  </h1>

                  <p className="bl-lead">
                    Expert tips, real events, planning guides
                    and the latest trends, all in one place.
                  </p>

                  <ul className="bl-points">

                    {heroPoints.map(([Icon, t]) => (
                      <li key={t}>
                        <span>
                          <Icon size={20} />
                        </span>
                        {t}
                      </li>
                    ))}

                  </ul>

                </div>

                {/* Hero Image Collage */}

                <div
                  className="bl-collage"
                  aria-hidden="true"
                >

                  {collage.map(([t, src], i) => (
                    <figure
                      key={t}
                      className={`bl-polaroid p${i}`}
                    >
                      <img src={src} alt="" />
                      <figcaption>{t}</figcaption>
                    </figure>
                  ))}

                </div>

              </div>

            </section>

            {/* POPULAR CATEGORIES */}

            <section className="bl-cats">

              <div className="bl-wrap bl-cats-row">

                <h2>
                  Popular <span>Categories</span>
                </h2>

                <div
                  className="bl-chips"
                  role="tablist"
                  aria-label="Blog categories"
                >

                  {[
                    { name: "All", icon: Sparkles },
                    ...categories,
                  ].map(({ name, icon: Icon }) => (

                    <button
                      key={name}
                      type="button"
                      role="tab"
                      aria-selected={filter === name}
                      className={
                        filter === name ? "on" : ""
                      }
                      onClick={() => {
                        setFilter(name);
                        setShowAll(false);
                      }}
                    >
                      <span>
                        <Icon size={18} />
                      </span>

                      {name}
                    </button>

                  ))}

                </div>

              </div>

            </section>

            {/* MAIN BLOG LAYOUT */}

            <div
              className="bl-wrap bl-layout"
              ref={listRef}
            >

              {/* BLOG CARDS */}

              <div className="bl-main">

                {filtering ? (

                  /* FILTERED RESULTS */

                  <>

                    <div className="bl-results-heading">

                      <h2 className="bl-results-title">
                        {filter === "All"
                          ? query.trim()
                            ? "Search Results"
                            : "All Blogs"
                          : filter}

                        <span className="bl-count">
                          {results.length}{" "}
                          {results.length === 1
                            ? "blog"
                            : "blogs"}
                        </span>
                      </h2>

                      {(query.trim() || filter !== "All") && (
                        <button
                          type="button"
                          className="bl-clear"
                          onClick={reset}
                        >
                          Clear Filters
                        </button>
                      )}

                    </div>

                    {results.length ? (

                      <div className="bl-three">

                        {results.map((p) => (
                          <BlogCard
                            key={p.slug}
                            p={p}
                            onOpen={open}
                          />
                        ))}

                      </div>

                    ) : (

                      <div className="bl-empty">

                        <Search size={22} />

                        <h3>No blogs found</h3>

                        <p>
                          Try another word or choose a
                          different category.
                        </p>

                        <button
                          type="button"
                          className="bl-btn bl-primary"
                          onClick={reset}
                        >
                          Show all blogs
                        </button>

                      </div>

                    )}

                  </>

                ) : (

                  /* FEATURED STORIES */

                  <>

                    <h2 className="bl-h">
                      Featured <span>Stories</span>
                    </h2>

                    <div className="bl-three">

                      {topStories.map((p) => (
                        <BlogCard
                          key={p.slug}
                          p={p}
                          onOpen={open}
                        />
                      ))}

                    </div>

                  </>

                )}

              </div>

              {/* SIDEBAR */}

              <aside className="bl-side">

                {/* Search */}

                <label className="bl-sbox">

                  <input
                    type="search"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setShowAll(false);
                    }}
                    placeholder="Search blogs..."
                    aria-label="Search blogs"
                  />

                  <span>
                    <Search size={18} />
                  </span>

                </label>

                {/* Newsletter */}

                <div className="bl-news">

                  <h3>Stay Inspired!</h3>

                  <p>
                    Subscribe to our newsletter and get the
                    latest event tips &amp; trends in your inbox.
                  </p>

                  {subscribed ? (

                    <p className="bl-thanks">
                      <Check size={16} />
                      Thank you for subscribing!
                    </p>

                  ) : (

                    <form
                      onSubmit={(e) => {
                        e.preventDefault();

                        if (email.trim()) {
                          setSubscribed(true);
                        }
                      }}
                    >

                      <div className="bl-mail">

                        <Mail size={16} />

                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) =>
                            setEmail(e.target.value)
                          }
                          placeholder="Enter your email address"
                          aria-label="Email address"
                        />

                      </div>

                      <button
                        type="submit"
                        className="bl-btn bl-white"
                      >
                        <Send size={15} />
                        Subscribe Now
                      </button>

                    </form>

                  )}

                </div>

                {/* Trending Blogs */}

                <div className="bl-trend">

                  <h3>
                    <Flame size={18} />
                    Trending Now
                  </h3>

                  <ol>

                    {trending.map((p) => (
                      <li key={p.slug}>

                        <button
                          type="button"
                          onClick={() => open(p.slug)}
                        >

                          <img
                            src={p.image}
                            alt=""
                            loading="lazy"
                          />

                          <span>
                            <b>{p.title}</b>
                          </span>

                        </button>

                      </li>
                    ))}

                  </ol>

                  <button
                    type="button"
                    className="bl-viewall"
                    onClick={showAllBlogs}
                  >
                    View All Trending
                    <ArrowRight size={15} />
                  </button>

                </div>

              </aside>

            </div>

            {/* LATEST BLOGS */}

            {!filtering && (

              <section className="bl-wrap bl-latest">

                <div className="bl-latest-head">

                  <h2 className="bl-h">
                    Latest from the <span>Blog</span>
                  </h2>

                  <button
                    type="button"
                    className="bl-link"
                    onClick={showAllBlogs}
                  >
                    View All Blogs
                    <ArrowRight size={15} />
                  </button>

                </div>

                <div className="bl-four">

                  {latest.map((p) => (
                    <BlogCard
                      key={p.slug}
                      p={p}
                      onOpen={open}
                    />
                  ))}

                </div>

              </section>

            )}

          </>

        )}

      </main>

      <Footer />
    </>
  );
}
