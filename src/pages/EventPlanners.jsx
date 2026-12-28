import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight, Building2, Cake, Check, ChevronDown, ChevronRight, ClipboardList,
  FileText, Gem, Heart, LayoutGrid, MapPin, MessageCircle, Palette, PartyPopper,
  Plane, Search, Send, Users, Wine,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./EventPlanners.css";

/* ---------- links: change these to match your routes ---------- */
const PLANNERS_PATH = "/vendor-categories";
const INQUIRY_PATH = "/enquiry";
const plannerPath = () => PLANNERS_PATH;
const inquiryPath = () => `${INQUIRY_PATH}?category=${encodeURIComponent("Event Planner")}`;

/* ---------- photos ----------
   Put your pictures in the "public/images" folder and write the path here,
   for example "/images/wedding.jpg". Leave "" to show a pink gradient instead. */
const IMAGES = {
  hero: {
    Weddings: "/Golden Mandap Wedding Ceremony.png",
    Birthdays: "/Joyful Birthday Cake Celebration.png",
    "Corporate Events": "/Corporate Summit Networking Reception.png",
    Anniversaries: "/Romantic Anniversary Cake Cutting Celebration.png",
  },
  planners: {
    "Wedding & Event Planning": "/Lavish Red and Gold Wedding Stage.png",
    "Luxury Wedding Direction": "/Luxurious Ivory Floral Wedding Stage.png",
    "Social & Milestone Events": "/Joyful Indian Family Celebration.png",
    "Production & Corporate Events": "/Glittering Indian Wedding Dance Stage.png",
  },
  occasions: {
    Weddings: "/Golden Mandap Wedding Ceremony.png",
    "Birthdays & Milestones": "/Joyful Birthday Cake Celebration.png",
    "Engagements & Rokas": "/Rohan and Eisha’s Floral Engagement.png",
    "Corporate Events": "/Corporate Summit Networking Reception.png",
    Anniversaries: "/Romantic Anniversary Cake Cutting Celebration.png",
    "Parties & Festive Gatherings": "/party.png",
  },
};

/* ---------- content ---------- */
const filters = ["All Occasions", "Weddings", "Birthdays", "Corporate Events", "Anniversaries & Parties"];

/* Sample cards: replace with real partners */
const planners = [
  { name: "Wedding & Event Planning", line: "Full-service planning, mandaps and sangeet choreography.", city: "Your City", tags: ["Weddings", "Sangeet", "Mandap"], occasions: ["Weddings"], blurb: "Plans every function from start to finish, with decor and choreography handled in one place." },
  { name: "Luxury Wedding Direction", line: "End-to-end styling and destination setups.", city: "Your City", tags: ["Weddings", "Destination", "Styling"], occasions: ["Weddings"], blurb: "Creative direction and styling for weddings at home or away." },
  { name: "Social & Milestone Events", line: "Styling and smooth timelines for anniversaries and birthdays.", city: "Your City", tags: ["Birthdays", "Anniversaries", "Parties"], occasions: ["Birthdays", "Anniversaries & Parties"], blurb: "Themed setups and well-run timelines for the moments that matter." },
  { name: "Production & Corporate Events", line: "AV, stage, emcees and lighting for large events.", city: "Your City", tags: ["Corporate", "Stage", "AV"], occasions: ["Corporate Events"], blurb: "Stage, sound, lighting and hosts for conferences, launches and annual days." },
];

const occasions = [
  { icon: Heart, title: "Weddings", text: "Full coordination, decor and every function, from Haldi to Reception.", terms: ["wedding"] },
  { icon: Cake, title: "Birthdays & Milestones", text: "Themed kids' parties, surprise setups and milestone celebrations.", terms: ["birthday"] },
  { icon: Gem, title: "Engagements & Rokas", text: "Ring ceremony setups, floral backdrops and styling.", terms: ["engagement", "roka"] },
  { icon: Building2, title: "Corporate Events", text: "Conferences, launches, team events and annual days.", terms: ["corporate"] },
  { icon: Wine, title: "Anniversaries", text: "Intimate dinners to grand celebrations.", terms: ["anniversary"] },
  { icon: PartyPopper, title: "Parties & Festive Gatherings", text: "Cocktail nights, Diwali parties and get-togethers.", terms: ["party", "parties", "festive"] },
];

const services = [
  [LayoutGrid, "Full Event Planning", "Help from the first idea to the last guest leaving."],
  [Palette, "Theme & Decor Design", "Themes, stage, florals and lighting that suit your style."],
  [Users, "Vendor Coordination", "Shortlisting and managing caterers, photographers and entertainers for you."],
  [Plane, "Destination Events", "Venues, travel and logistics for events away from home."],
  [ClipboardList, "On-Day Coordination", "Someone to run the timeline and vendors, so you can enjoy the day."],
];

const why = [
  [LayoutGrid, "One place to explore", "Planners, venues, decorators, caterers and more, all in one place."],
  [Search, "See their work", "Check portfolios and services on each profile."],
  [FileText, "Get a quote that fits", "Send an enquiry and the planner replies with a quote for your event. Prices appear only in quotes, because they depend on your date, guest count and needs."],
  [MessageCircle, "Chat directly", "Ask questions in chat before you decide."],
];

const steps = [
  ["Check experience", "Look for events like yours in size and style, and ask to see recent work."],
  ["Review services", "Find out what the quote includes: styling, vendor management and on-day staff."],
  ["Share your requirements", "Dates, city, guest count, budget range and any rituals or themes."],
  ["Compare and decide", "Compare quotes on what is included, and get the payment schedule and cancellation terms in writing."],
];

const questions = [
  "Are you available on my date?",
  "Have you handled events like mine?",
  "What exactly is included in your quote?",
  "Who will be on site on the day?",
  "Do you work with preferred vendors, and can I bring my own?",
  "What are your payment schedule and cancellation terms?",
];

const faqs = [
  ["What does an event planner do?", "A planner organises your event for you. Depending on the service, that can mean design, vendor coordination, scheduling and running the day."],
  ["How early should I book a planner?", "A good guide is at least 2 to 6 months ahead. For weddings and busy seasons, book earlier."],
  ["How much does a planner cost?", "It depends on your event, date, guest count and the services you need. Planners share a price in a quote after you send an enquiry."],
  ["What is the difference between a wedding planner and an event planner?", "A wedding planner focuses on weddings. An event planner handles a wider range, such as birthdays and corporate events."],
  ["Can I hire a planner for just the event day?", "Many planners offer on-day coordination. Check the profile or ask in your enquiry."],
  ["How do I get a quote?", "Open a planner's profile, choose Send Inquiry, and share your event details."],
];

/* ---------- small building blocks ---------- */
function Heading({ title, sub, children }) {
  return (
    <div className="ep-head">
      <div>
        <h2>{title}</h2>
        {sub && <p>{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function IconCircle({ icon: Icon }) {
  return (
    <span className="ep-ico">
      <Icon size={22} strokeWidth={1.9} />
    </span>
  );
}

/* Image tile in the same style as your Event Categories cards */
function ImageTile({ image, fallbackIcon: Icon, title, text, to }) {
  return (
    <Link to={to} className="ep-tile">
      {image ? <img src={image} alt="" loading="lazy" /> : <span className="ep-bgicon"><Icon size={64} strokeWidth={1.2} /></span>}
      <div className="ep-tile-shade" />
      <div className="ep-tile-body">
        <div className="ep-tile-title">
          <span><Icon size={16} strokeWidth={1.9} /></span>
          <h3>{title}</h3>
        </div>
        {text && <p>{text}</p>}
        <span className="ep-tile-link">Explore Planners <ArrowRight size={15} /></span>
      </div>
    </Link>
  );
}

export default function EventPlanner() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(filters[0]);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    document.title = "Event Planners | Find the Right Planner for Your Event | HarEvent";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "description";
      document.head.appendChild(meta);
    }
    meta.content = "Browse event planners for weddings, birthdays and corporate events. See their work, compare services and send an enquiry to get a quote on HarEvent.";
  }, []);

  const shown = planners.filter((p) => filter === filters[0] || p.occasions.includes(filter));
  const heroTiles = [[Heart, "Weddings"], [Cake, "Birthdays"], [Building2, "Corporate Events"], [Wine, "Anniversaries"]];

  return (
    <>
      <Navbar />
      <main className="ep-page">
        {/* HERO */}
        <section className="ep-hero">
          <div className="ep-wrap ep-hero-grid">
            <div>
              <nav aria-label="Breadcrumb" className="ep-crumb">
                <Link to="/">Home</Link>
                <ChevronRight size={15} />
                <span>Event Planners</span>
              </nav>
              <span className="ep-eyebrow"><i />EVENT PLANNING MADE SIMPLE</span>
              <h1>Find an Event Planner <span>Who Gets Your Vision</span></h1>
              <p className="ep-lead">
                Browse event planners for weddings, birthdays, corporate events and more. See their work, compare their services, and send an enquiry to get a quote.
              </p>
              <div className="ep-actions">
                <Link to={plannerPath()} className="ep-btn ep-primary">Find an Event Planner <ArrowRight size={16} /></Link>
                <Link to={inquiryPath()} className="ep-btn ep-ghost">Send an Inquiry</Link>
              </div>
              <ul className="ep-chips">
                {["See their work", "Compare services", "Get a quote"].map((t) => (
                  <li key={t}><Check size={15} />{t}</li>
                ))}
              </ul>
              <form
                className="ep-searchform"
                onSubmit={(e) => { e.preventDefault(); navigate(plannerPath()); }}
              >
                <MapPin size={19} />
                <input
                  type="search" value={query} onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search planners by city or event type" aria-label="Search planners"
                />
                <button type="submit" className="ep-btn ep-primary"><Search size={15} />Search</button>
              </form>
            </div>

            <div className="ep-mosaic" aria-hidden="true">
              {heroTiles.map(([Icon, name], i) => (
                <div key={name} className={`ep-mini ep-mini-${i}`}>
                  {IMAGES.hero[name] ? <img src={IMAGES.hero[name]} alt="" /> : <span className="ep-bgicon"><Icon size={64} strokeWidth={1.2} /></span>}
                  <div className="ep-tile-shade" />
                  <div className="ep-mini-label">
                    <span><Icon size={16} /></span>
                    <b>{name}</b>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURED PLANNERS */}
        <section className="ep-wrap ep-sec">
          <Heading title="Featured Event Planners" sub="Explore planners and their past work, then send an enquiry to the ones you like.">
            <Link to={plannerPath()} className="ep-link">View All Planners <ArrowRight size={15} /></Link>
          </Heading>
          <div className="ep-tabs" role="tablist" aria-label="Filter by occasion">
            {filters.map((f) => (
              <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? "on" : ""} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          <div className="ep-grid ep-g4">
            {shown.map((p) => (
              <article key={p.name} className="ep-planner">
                <div className="ep-cover">
                  {IMAGES.planners[p.name] ? (
                    <>
                      <img src={IMAGES.planners[p.name]} alt="" loading="lazy" />
                      <div className="ep-tile-shade" />
                    </>
                  ) : (
                    <b>{p.name[0]}</b>
                  )}
                  <span className="ep-tag">Featured</span>
                </div>
                <div className="ep-pbody">
                  <h3>{p.name}</h3>
                  <p className="ep-line">{p.line}</p>
                  <p className="ep-city"><MapPin size={14} />{p.city}</p>
                  <div className="ep-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <p className="ep-blurb">{p.blurb}</p>
                  <div className="ep-pair">
                    <Link to={inquiryPath()} className="ep-btn ep-primary sm"><Send size={13} />Send Inquiry</Link>
                    <Link to="/vendor-profile" className="ep-btn ep-ghost sm">View Profile</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* OCCASIONS */}
        <section className="ep-tint">
          <div className="ep-wrap ep-sec">
            <Heading title="Find a Planner for Your Event" sub="Choose your occasion to see planners who specialise in it.">
              <Link to={plannerPath()} className="ep-link">Browse all occasions <ArrowRight size={15} /></Link>
            </Heading>
            <div className="ep-grid ep-g3">
              {occasions.map((o) => (
                <ImageTile
                  key={o.title} image={IMAGES.occasions[o.title]} fallbackIcon={o.icon}
                  title={o.title} text={o.text} to={plannerPath(o.title)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="ep-wrap ep-sec">
          <Heading title="What an Event Planner Can Do for You" sub="Planners offer different levels of help, so choose what you need. Services vary by planner, so check each profile or ask in your enquiry." />
          <div className="ep-grid ep-g5">
            {services.map(([Icon, t, d]) => (
              <article key={t} className="ep-card ep-center">
                <IconCircle icon={Icon} />
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </section>

        {/* WHY HAREVENT */}
        <section className="ep-tint">
          <div className="ep-wrap ep-sec">
            <Heading title="Why Find Your Planner on HarEvent" />
            <div className="ep-grid ep-g4">
              {why.map(([Icon, t, d]) => (
                <article key={t} className="ep-card ep-center">
                  <IconCircle icon={Icon} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* HOW TO CHOOSE */}
        <section className="ep-wrap ep-sec">
          <Heading title="How to Choose the Right Planner" sub="Four simple steps to find the right fit." />
          <div className="ep-choose">
            <ol className="ep-steps">
              {steps.map(([t, d], i) => (
                <li key={t}>
                  <b>{i + 1}</b>
                  <div><h3>{t}</h3><p>{d}</p></div>
                </li>
              ))}
            </ol>
            <aside className="ep-ask">
              <h3>Questions to ask a planner</h3>
              <ul>{questions.map((q) => <li key={q}><Check size={16} />{q}</li>)}</ul>
            </aside>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="ep-wrap">
          <div className="ep-cta">
            <div>
              <h2>Not Sure Where to Start?</h2>
              <p>Tell us about your event, guest count and budget range, and send one enquiry to the planners you like.</p>
            </div>
            <div className="ep-cta-btns">
              <Link to={inquiryPath()} className="ep-btn ep-white">Send an Inquiry <ArrowRight size={16} /></Link>
              <Link to={plannerPath()} className="ep-cta-link">Or explore all planners on your own →</Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="ep-sec ep-faq">
          <Heading title="Frequently Asked Questions" />
          {faqs.map(([q, a], i) => (
            <div key={q} className={`ep-qa ${open === i ? "open" : ""}`}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {q}<ChevronDown size={18} />
              </button>
              {open === i && <p>{a}</p>}
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </>
  );
}