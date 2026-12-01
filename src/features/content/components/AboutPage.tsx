import {
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  Landmark,
  MapPin,
  Network,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { usePageReveal } from "../../../shared/hooks/usePageReveal";
import { leaders } from "../data/publicContent";
const objectives = [
  "Preserve and celebrate Ahir heritage and cultural identity",
  "Support education, mentoring and professional development",
  "Encourage youth leadership and women’s participation",
  "Organize health, service and family-welfare programmes",
  "Build trusted connections among Vadodara families",
  "Respond together during community needs and emergencies",
];
const heritageChapters = [
  {
    number: "01",
    title: "Ancient references",
    text: "Historical literature and inscriptions use the name Abhira, from which the modern name Ahir is widely understood to have developed.",
  },
  {
    number: "02",
    title: "Pastoral and agricultural life",
    text: "Across regions, Ahir communities have long been associated with cattle care, dairying, farming and the knowledge required to sustain village life.",
  },
  {
    number: "03",
    title: "A strong presence in western India",
    text: "Ahir families established deep roots across Gujarat, Kutch, Saurashtra, Maharashtra and other parts of India, creating distinct regional traditions.",
  },
  {
    number: "04",
    title: "Community in a changing world",
    text: "Education, enterprise, public service and professional life have broadened opportunity while festivals, family traditions and community service preserve identity.",
  },
];
export function AboutPage() {
  const pageRef = usePageReveal();
  return (
    <main ref={pageRef} className="about-v2 modern-public-page">
      <section className="about-hero-v2">
        <div className="page-shell">
          <div>
            <span>About our community</span>
            <h1>
              Ancient roots.
              <br />
              <em>A living heritage.</em>
            </h1>
            <p>
              Learn about the wider Ahir Samaj, its history and values, and the
              Vadodara community carrying that legacy forward.
            </p>
          </div>
          <aside>
            <Landmark />
            <strong>Heritage · Courage · Service</strong>
            <p>
              Honouring the stories of earlier generations while creating
              opportunity for those to come.
            </p>
          </aside>
        </div>
      </section>

      <section className="ahir-overview-v3 page-shell">
        <div className="ahir-overview-heading-v3">
          <p className="section-kicker">About Ahir Samaj</p>
          <h2>A community shaped by heritage, work and belonging</h2>
          <div className="ahir-name-card-v3">
            <span className="brand-emblem-card">
              <img src="/images/ahir-samaj-vadodara-logo.png" alt="" />
            </span>
            <div>
              <small>Historic name</small>
              <strong>Abhira to Ahir</strong>
              <p>
                The word Ahir is widely connected with the older name Abhira
                found in historical records.
              </p>
            </div>
          </div>
        </div>
        <div className="ahir-overview-copy-v3">
          <p>
            Ahir Samaj is a diverse Indian community with a strong presence
            across Gujarat and many other regions of the country. Historically
            connected with pastoral life, cattle care, dairying and agriculture,
            Ahir families helped sustain local economies and village communities
            over many generations.
          </p>
          <p>
            Many Ahir traditions express devotion to Shri Krishna and identify
            with the wider Yadava heritage. These connections live through
            faith, family stories, festivals, music, dress, food and regional
            customs. Practices and oral histories differ by place, and that
            diversity is an important part of the community’s identity.
          </p>
          <p>
            Today, Ahir community members contribute in education, business,
            farming, technology, healthcare, public service, defence, arts and
            many other fields. Shared values of courage, honest work, mutual
            support and respect for elders continue to connect families across
            changing ways of life.
          </p>
          <aside className="history-note-v3">
            <BookOpen />
            <div>
              <strong>History and living tradition</strong>
              <p>
                Written records, inscriptions and community memory tell
                different parts of the story. This page respects both documented
                history and regional oral traditions without presenting every
                tradition as a settled historical fact.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="ahir-heritage-v3">
        <div className="page-shell">
          <div className="heritage-heading-v3">
            <div>
              <p className="section-kicker light">History of Ahir Samaj</p>
              <h2>
                From the Abhiras of historical records to communities across
                modern India
              </h2>
            </div>
            <p>
              The story spans centuries and many regions. These chapters provide
              a clear introduction to the community’s historical presence and
              evolving social life.
            </p>
          </div>
          <div className="heritage-journey-v3">
            {heritageChapters.map((chapter) => (
              <article key={chapter.number}>
                <span>{chapter.number}</span>
                <div>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.text}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="heritage-values-v3">
            <span>
              <Landmark />
              <strong>Cultural heritage</strong>
              <small>Language, faith, festivals and folk traditions</small>
            </span>
            <span>
              <HeartHandshake />
              <strong>Community support</strong>
              <small>Families helping families through every generation</small>
            </span>
            <span>
              <BookOpen />
              <strong>Education and progress</strong>
              <small>Learning as a path to wider opportunity</small>
            </span>
            <span>
              <ShieldCheck />
              <strong>Courage and service</strong>
              <small>Responsibility toward society and the nation</small>
            </span>
          </div>
        </div>
      </section>

      <section className="about-intro-v2 page-shell">
        <div>
          <p className="section-kicker">Ahir Samaj Vadodara</p>
          <h2>Broad heritage. A strong local community.</h2>
        </div>
        <div>
          <p>
            Ahir families from different parts of Gujarat and India have made
            Vadodara their home. Community gatherings help families stay
            connected, welcome newcomers and pass language, values and cultural
            traditions to younger generations.
          </p>
          <p>
            Ahir Samaj Vadodara brings elders, families, professionals, women
            and youth together through education, culture, wellbeing and social
            contribution.
          </p>
        </div>
      </section>
      <section className="history-v2">
        <div className="page-shell">
          <div className="history-copy-v2">
            <p className="section-kicker light">Vadodara chapter</p>
            <h2>From local gatherings to a connected chapter</h2>
            <p>
              Each stage of our local journey has expanded participation while
              keeping relationships and cultural values at the centre.
            </p>
          </div>
          <div className="timeline-v2">
            <article>
              <time>1978</time>
              <div>
                <strong>Community foundations</strong>
                <p>
                  Vadodara families began regular gatherings and mutual support.
                </p>
              </div>
            </article>
            <article>
              <time>1996</time>
              <div>
                <strong>Education initiatives</strong>
                <p>
                  Student guidance and scholarship support became a priority.
                </p>
              </div>
            </article>
            <article>
              <time>2012</time>
              <div>
                <strong>Broader participation</strong>
                <p>
                  Youth, women and professional groups grew across the city.
                </p>
              </div>
            </article>
            <article>
              <time>2026</time>
              <div>
                <strong>A secure digital chapter</strong>
                <p>
                  Events, communication and member services come together
                  online.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="purpose-v2 page-shell">
        <article>
          <Target />
          <span>Vision</span>
          <h3>
            A united, educated and compassionate community where heritage
            inspires progress.
          </h3>
        </article>
        <article>
          <BookOpen />
          <span>Mission</span>
          <h3>
            Connect families, preserve culture and create opportunities through
            service and learning.
          </h3>
        </article>
        <article>
          <HeartHandshake />
          <span>Commitment</span>
          <h3>
            Welcome every generation and serve the community with transparency
            and care.
          </h3>
        </article>
      </section>
      <section className="objectives-v2 page-shell">
        <div>
          <p className="section-kicker">Community objectives</p>
          <h2>Practical work with lasting impact</h2>
          <p>
            Our objectives guide programmes, partnerships and volunteer action
            throughout the year.
          </p>
        </div>
        <div>
          {objectives.map((item) => (
            <span key={item}>
              <CheckCircle2 />
              {item}
            </span>
          ))}
        </div>
      </section>
      <section className="committee-v2">
        <div className="page-shell">
          <div className="section-heading-v2">
            <div>
              <p className="section-kicker light">Committee members</p>
              <h2>Serving with responsibility</h2>
              <p>Public leadership profiles shared with consent.</p>
            </div>
          </div>
          <div className="committee-grid-v2">
            {leaders.map((person) => (
              <article key={person.name}>
                <span style={{ background: person.color }}>
                  {person.initials}
                </span>
                <small>{person.role}</small>
                <h3>{person.name}</h3>
                <p>
                  <MapPin />
                  {person.area}, Vadodara
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="organization-v2 page-shell">
        <div className="organization-heading">
          <p className="section-kicker">Organization structure</p>
          <h2>Clear leadership. Shared participation.</h2>
          <p>
            Committee teams coordinate programmes while working closely with
            volunteers, families and community advisors.
          </p>
        </div>
        <div className="org-chart-v2">
          <div className="org-top">
            <ShieldCheck />
            <span>
              <small>Governance</small>
              <strong>President & Executive Committee</strong>
            </span>
          </div>
          <i />
          <div className="org-middle">
            <span>
              <Users />
              <small>Community</small>
              <strong>Membership & Family Welfare</strong>
            </span>
            <span>
              <BookOpen />
              <small>Development</small>
              <strong>Education & Youth</strong>
            </span>
            <span>
              <HeartHandshake />
              <small>Service</small>
              <strong>Women & Social Initiatives</strong>
            </span>
            <span>
              <Network />
              <small>Engagement</small>
              <strong>Events & Communications</strong>
            </span>
          </div>
          <i />
          <div className="org-base">
            <Users />
            <span>
              <small>Community foundation</small>
              <strong>Members, families, volunteers and advisors</strong>
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
