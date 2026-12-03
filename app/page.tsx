import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import InsurerPanel from "@/components/InsurerPanel";
import KiswahiliSummary from "@/components/KiswahiliSummary";
import { PATIENT_GUIDES } from "@/lib/guides";
import { CLINIC_HOURS, FACS_PROFILE, GOOGLE_RATING, INSURANCE } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const WHATSAPP_NUMBER = "254721446206";
const PHONE_DISPLAY = "0721 446 206";
const OFFICE_PHONE = "254798595946";
const OFFICE_PHONE_DISPLAY = "0798 595 946";
const EMAIL = "johnkinyua@gmail.com";


const MAPS_DIRECTIONS =
  "https://www.google.com/maps/search/?api=1&query=Aga%20Khan%20Hospital%20Mombasa%20Drs%20Plaza";
const MAPS_EMBED =
  "https://www.google.com/maps?q=Aga%20Khan%20Hospital%20Mombasa%20Doctors%20Plaza&output=embed";

const SERVICES = [
  {
    title: "Vascular surgery",
    text: "Arterial and venous disease, carotid disease, limb ischaemia and aneurysm assessment, with open and endovascular options.",
    href: "/services/vascular-surgery",
    icon: "M12 3v18M8 7c0 3 8 3 8 6s-8 3-8 6",
  },
  {
    title: "Varicose veins",
    text: "Duplex-guided assessment and endovenous laser ablation (EVLA) for symptomatic veins, swelling, skin changes and ulcers.",
    href: "/services/varicose-veins",
    icon: "M9 3c2 3-2 5 0 8s-2 5 0 10M15 3c-2 3 2 5 0 8s2 5 0 10",
  },
  {
    title: "Dialysis access",
    text: "AV fistula and AV graft creation, planning and salvage, including management of central venous stenosis.",
    href: "/services/dialysis-access",
    icon: "M4 8h10a4 4 0 0 1 0 8H4M14 12h6",
  },
  {
    title: "Laparoscopic surgery",
    text: "Keyhole surgery for hernias, gallbladder disease and other abdominal conditions, supporting a faster recovery.",
    href: "/services/gallbladder-surgery",
    icon: "M12 4v4M12 16v4M4 12h4M16 12h4M12 4a8 8 0 1 0 0.01 0",
  },
  {
    title: "GI endoscopy",
    text: "Diagnostic and therapeutic OGD and colonoscopy, including dilatation of strictures.",
    href: "/services/gi-endoscopy",
    icon: "M5 4h6v6H5zM13 14h6v6h-6zM11 7h3a3 3 0 0 1 3 3v4",
  },
  {
    title: "General & trauma surgery",
    text: "Elective and emergency general surgery, colorectal conditions, and chest and abdominal trauma.",
    href: "/services",
    icon: "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6zM9 12l2 2 4-4",
  },
];

const GUIDES = PATIENT_GUIDES;

// "What brings you here?" quick-finder: plain-language concerns mapped to the right page.
const FINDER = [
  {
    title: "Swollen, aching or bulging leg veins",
    sw: "Mishipa ya miguu iliyovimba au kuuma",
    href: "/services/varicose-veins",
    tone: "vascular",
  },
  {
    title: "Leg pain on walking, or a cold or discoloured foot",
    sw: "Maumivu ya mguu unapotembea, au mguu baridi",
    href: "/services/vascular-surgery",
    tone: "vascular",
  },
  {
    title: "A wound or ulcer on the foot with diabetes",
    sw: "Kidonda cha mguu kwa mgonjwa wa kisukari",
    href: "/patient-guides/diabetic-foot",
    tone: "vascular",
  },
  {
    title: "Kidney failure and needing dialysis access",
    sw: "Figo kushindwa kufanya kazi na kuhitaji dialysis",
    href: "/services/dialysis-access",
    tone: "vascular",
  },
  {
    title: "A lump in the groin, at the navel or near a scar",
    sw: "Uvimbe kwenye kinena, kitovu au kovu",
    href: "/services/hernia-surgery",
    tone: "abdomen",
  },
  {
    title: "Upper abdominal pain after meals, or gallstones",
    sw: "Maumivu ya tumbo baada ya kula, au mawe ya nyongo",
    href: "/services/gallbladder-surgery",
    tone: "abdomen",
  },
  {
    title: "Heartburn, swallowing difficulty, bleeding or a change in bowel habit",
    sw: "Kiungulia, shida ya kumeza, damu au mabadiliko ya choo",
    href: "/services/gi-endoscopy",
    tone: "abdomen",
  },
  {
    title: "A mini-stroke, or narrowing of the neck arteries",
    sw: "Kiharusi kidogo au mishipa ya shingo iliyobana",
    href: "/services/carotid-disease",
    tone: "vascular",
  },
  {
    title: "Already have a diagnosis and want a specialist view",
    sw: "Una utambuzi tayari na unataka maoni ya pili",
    href: "/second-opinion",
    tone: "opinion",
  },
];

function Icon({ d }: { d: string }) {
  return (
    <svg
      aria-hidden="true"
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#0a6a73"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={d} />
    </svg>
  );
}

export default function HomePage() {
  const waBookLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello HealthPro Surgery, I’d like to book a consultation."
  )}`;

  const waSecondOpinionLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Hello HealthPro Surgery, I would like a second opinion.\n\nI am (the patient / a relative / a referring doctor):\nMain concern:\n\nKindly advise the next steps."
  )}`;

  return (
    <div className="home">
      {/* HERO */}
      <section className="bleed bandWhite">
        <div className="wrap homeHero">
          <div className="homeHeroText">
            <div className="eyebrow">Consultant General, Vascular &amp; Laparoscopic Surgeon</div>
            <h1 className="homeHeroTitle">
              Specialist surgical care, explained clearly and delivered safely.
            </h1>
            <p className="lead">
              Vascular, laparoscopic and general surgery, GI endoscopy and dialysis access in
              Mombasa — with evidence-based treatment plans and direct access to your surgeon.
            </p>
            <div className="btnRow" style={{ paddingTop: 6 }}>
              <a className="btn btnPrimary" href={waBookLink} target="_blank" rel="noreferrer">
                Book a consultation
              </a>
              <Link className="btn" href="/second-opinion">
                Online second opinion
              </Link>
            </div>
            <ul className="trustRow" aria-label="Why patients choose HealthPro">
              <li>
                <a href={GOOGLE_RATING.url} target="_blank" rel="noreferrer" className="trustRating">
                  <span className="trustStars" aria-hidden="true">★★★★★</span>
                  <b>{GOOGLE_RATING.rating}</b> on Google · {GOOGLE_RATING.count} reviews
                </a>
              </li>
              <li>
                <a href="#insurance">All Kenyan medical insurers accepted</a>
              </li>
              <li>Fees confirmed with you before any treatment</li>
              <li>WhatsApp messages answered the same working day</li>
            </ul>
            <div className="chips">
              <span className="chip">MBChB</span>
              <span className="chip">FCS(ECSA) General Surgery</span>
              <a
                className="chip chipLink"
                href={FACS_PROFILE}
                target="_blank"
                rel="noreferrer"
                title="Fellow of the American College of Surgeons: view ACS profile"
              >
                FACS ↗
              </a>
              <span className="chip">COSECSA Faculty</span>
              <span className="chip">Vascular Fellowship, Paris</span>
            </div>
            <KiswahiliSummary>
              <p>
                HealthPro Surgery inatoa huduma za upasuaji wa mishipa ya damu, upasuaji kwa njia ya
                tundu dogo (laparoscopic), upasuaji wa jumla na uchunguzi wa mfumo wa chakula
                (endoscopy) mjini Mombasa. Kliniki yetu iko Aga Khan Hospital Mombasa, Doctors&apos;
                Plaza, ghorofa ya kwanza. Bima zote za Kenya zinakubaliwa.
              </p>
              <p>Kwa miadi, piga simu ofisini: 0798 595 946, au wasiliana nasi kwa WhatsApp: 0721 446 206.</p>
            </KiswahiliSummary>
          </div>

          <div className="homeHeroMedia">
            <div className="portrait">
              <Image
                src="/images/dr-kinyua-theatre.jpg"
                alt="Dr John Kinyua Murithi, Consultant Vascular and General Surgeon, in the operating theatre"
                fill
                priority
                sizes="(max-width: 900px) 90vw, 460px"
              />
            </div>
            <div className="nameCard">
              <strong>Dr John Kinyua Murithi</strong>
              <span>MBChB, FCS(ECSA), FACS</span>
              <span>Aga Khan Hospital Mombasa · Doctors&apos; Plaza</span>
            </div>
          </div>
        </div>
      </section>

      {/* SYMPTOM FINDER */}
      <section className="bleed finderBand" aria-labelledby="finder-title">
        <div className="wrap">
          <div className="finderHead">
            <div className="eyebrow">Start here</div>
            <h2 id="finder-title" className="h2">
              What brings you here?
            </h2>
            <p className="lead">
              Choose the concern closest to yours. <span lang="sw">Chagua tatizo linalokuhusu.</span>
            </p>
          </div>
          <div className="finderLegend" aria-hidden="true">
            <span className="finderKey finder-vascular">Vascular &amp; dialysis</span>
            <span className="finderKey finder-abdomen">Abdominal &amp; GI</span>
            <span className="finderKey finder-opinion">Second opinion</span>
          </div>
          <div className="finderGrid">
            {FINDER.map((f) => (
              <Link key={f.href + f.title} className={`finderCard finder-${f.tone}`} href={f.href}>
                <span className="finderTitle">{f.title}</span>
                <span className="finderSw" lang="sw">
                  {f.sw}
                </span>
                <span className="finderArrow" aria-hidden="true">
                  →
                </span>
              </Link>
            ))}
          </div>
          <p className="finderFoot">
            Not sure, or concerned about something else?{" "}
            <a href={waBookLink} target="_blank" rel="noreferrer">
              Message us on WhatsApp
            </a>{" "}
            or call the office on <a href={`tel:+${OFFICE_PHONE}`}>{OFFICE_PHONE_DISPLAY}</a>.{" "}
            <Link href="/your-visit">Planning your visit? →</Link>
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bleed band">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <div className="eyebrow">Services</div>
              <h2 className="h2">
                Focused expertise across vascular, minimally invasive and general surgery
              </h2>
            </div>
            <Link className="textLink" href="/services">
              All services →
            </Link>
          </div>
          <div className="serviceGrid">
            {SERVICES.map((s) => (
              <Link key={s.title} className="serviceCard" href={s.href}>
                <Icon d={s.icon} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="more">Learn more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SURGEON */}
      <section className="bleed band bandNavy">
        <div className="wrap split">
          <div className="stack">
            <div className="eyebrow">Your surgeon</div>
            <h2 className="h2">Consultant-led care from first consultation to follow-up</h2>
            <p className="lead">
              Dr John Kinyua Murithi is a Consultant General, Vascular and Laparoscopic Surgeon based
              in Mombasa. He completed a vascular fellowship in Paris and has worked as a trauma
              surgeon in Somalia.
            </p>
            <p className="lead">
              At Coast General Teaching and Referral Hospital he serves as Head of Accident and
              Emergency, leads quality-improvement work and trains surgeons as COSECSA faculty.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px 20px" }}>
              <Link className="textLink" href="/about">
                Read full profile →
              </Link>
              <Link className="textLink" href="/global-surgery">
                Global surgery research &amp; advocacy →
              </Link>
            </div>
          </div>
          <div className="credGrid">
            <div className="cred">
              <strong>FACS</strong>
              <span>Fellow, American College of Surgeons</span>
            </div>
            <div className="cred">
              <strong>FCS(ECSA)</strong>
              <span>Fellow, College of Surgeons of East, Central &amp; Southern Africa</span>
            </div>
            <div className="cred">
              <strong>Paris</strong>
              <span>Vascular surgery fellowship</span>
            </div>
            <div className="cred">
              <strong>CGTRH</strong>
              <span>Head of Accident &amp; Emergency</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECOND OPINION */}
      <section className="bleed band bandWhite">
        <div className="wrap split">
          <div className="stack">
            <div className="eyebrow">Online second opinion</div>
            <h2 className="h2">An independent specialist opinion, in writing</h2>
            <p className="lead">
              Share your reports and history from anywhere — including on behalf of a relative. You
              pay only once your case is accepted, and receive a signed written report.
            </p>
            <div className="steps">
              <div className="step">
                <span className="stepNum">1</span>
                <div>
                  <strong>Submit your case.</strong> A short summary and your scan reports, lab
                  results and discharge summaries — no payment yet.
                </div>
              </div>
              <div className="step">
                <span className="stepNum">2</span>
                <div>
                  <strong>Pay once accepted.</strong> We confirm suitability, then send the M-Pesa
                  payment details.
                </div>
              </div>
              <div className="step">
                <span className="stepNum">3</span>
                <div>
                  <strong>Receive your written report.</strong> Within 24 hours of payment; weekend
                  requests may take slightly longer.
                </div>
              </div>
            </div>
          </div>

          <div className="priceCard">
            <div className="priceRow">
              <div>
                <b>Online review</b>
                <small>Written report within 24 hours of payment</small>
              </div>
              <div className="price">KSh 2,000</div>
            </div>
            <div className="priceRow">
              <div>
                <b>In-person consultation</b>
                <small>If examination is required</small>
              </div>
              <div className="price">KSh 3,000</div>
            </div>
            <p className="payNote">Payment is requested only after your case is accepted.</p>
            <Link className="btn btnPrimary" href="/second-opinion#request">
              Submit your case
            </Link>
            <a className="btn" href={waSecondOpinionLink} target="_blank" rel="noreferrer">
              Start on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* PATIENT GUIDES */}
      <section className="bleed band">
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <div className="eyebrow">Patient guides</div>
              <h2 className="h2">Answers before your appointment</h2>
            </div>
            <Link className="textLink" href="/patient-guides">
              All patient guides →
            </Link>
          </div>
          <div className="serviceGrid">
            {GUIDES.map((g) => (
              <Link key={g.title} className="guideCard" href={g.href}>
                <h3>{g.title}</h3>
                <p>{g.text}</p>
                <span className="more">Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* INSURANCE */}
      <section id="insurance" className="bleed band bandWhite" style={{ marginBottom: 56 }}>
        <div className="wrap">
          <div className="sectionHead">
            <div>
              <div className="eyebrow">Insurance &amp; payment</div>
              <h2 className="h2">Your insurance is accepted</h2>
              <p className="lead">
                {INSURANCE.local} are accepted, together with major international insurers. If you
                don&apos;t see yours, contact us — it is very likely covered.
              </p>
            </div>
          </div>
          <InsurerPanel />
        </div>
      </section>

      {/* VISIT */}
      <section className="bleed" style={{ paddingBottom: 88 }}>
        <div className="wrap">
          <div className="visit">
            <div className="visitText">
              <div className="eyebrow">Visit the clinic</div>
              <h2 className="h2">Aga Khan Hospital Mombasa</h2>
              <p className="lead">Doctors&apos; Plaza, First Floor, Mombasa</p>
              <div className="visitInfo">
                <div>
                  <b>Clinic hours</b>
                  {CLINIC_HOURS.map((h) => (
                    <span key={h.days} style={{ display: "block" }}>
                      {h.days}: {h.time}
                    </span>
                  ))}
                </div>
                <div>
                  <b>Contact</b>
                  Office: <a href={`tel:+${OFFICE_PHONE}`}>{OFFICE_PHONE_DISPLAY}</a>
                  <br />
                  WhatsApp:{" "}
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer">
                    {PHONE_DISPLAY}
                  </a>
                  <br />
                  <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </div>
              </div>
              <div className="btnRow">
                <a className="btn btnPrimary" href={MAPS_DIRECTIONS} target="_blank" rel="noreferrer">
                  Get directions
                </a>
                <a className="btn" href={`tel:+${OFFICE_PHONE}`}>
                  Call the clinic
                </a>
                <Link className="btn" href="/your-visit">
                  Plan your visit
                </Link>
              </div>
            </div>
            <div className="visitMap">
              <iframe
                title="Map showing Aga Khan Hospital Mombasa"
                src={MAPS_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
