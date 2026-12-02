import JoinForm from "@/components/join-form";
import SiteHeader from "@/components/site-header";

const initiatives = [
  {
    number: "01",
    icon: "🌱",
    title: "Ногоон хот",
    description:
      "Хотынхоо өнгө үзэмж, агаарыг сайжруулах мод тарих болон ногоон байгууламжийн аян.",
    label: "МОД ТАРИХ",
    tone: "sage",
  },
  {
    number: "02",
    icon: "♻️",
    title: "Хоггүй орчин",
    description:
      "Ангилан ялгалтыг хэвшүүлж, нэг удаагийн хэрэглээг багасгах бодит алхмууд.",
    label: "АНГИЛАН ЯЛГАХ",
    tone: "sand",
  },
  {
    number: "03",
    icon: "🌍",
    title: "Эко боловсрол",
    description:
      "Байгальд ээлтэй дадлыг өдөр тутмын амьдралдаа хэрэгжүүлэх мэдлэг, урам зориг.",
    label: "ХАМТДАА СУРАЛЦАХ",
    tone: "blue",
  },
];

const events = [
  {
    day: "12",
    month: "АРВАНХОЁРДУГААР САР",
    title: "Хуванцрын хэрэглээг бууруулъя",
    detail: "Eco Hub · 11:00",
    tag: "ЭКО УУЛЗАЛТ",
  },
  {
    day: "19",
    month: "АРВАНХОЁРДУГААР САР",
    title: "Өвлийн эко өдөрлөг",
    detail: "Улаанбаатар · 13:00",
    tag: "ХАМТЫН ӨДӨРЛӨГ",
  },
];

function LeafMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 32 32"
    >
      <path
        d="M25.5 5.5C14 5.2 6.2 9.5 6.2 18.2c0 4.4 3.2 7.2 7.2 7.2 8.7 0 13-7.8 12.1-19.9Z"
        fill="currentColor"
      />
      <path d="M7 27c3.5-6.4 7.4-10.4 14.3-14.4" stroke="#fff" strokeWidth="1.8" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="hero" id="home">
          <div className="hero-photo" aria-hidden="true" />
          <div className="hero-shade" aria-hidden="true" />
          <div className="hero-content page-width">
            <p className="eyebrow hero-eyebrow">
              <span /> БАЙГАЛЬД ЭЭЛТЭЙ ИРЭЭДҮЙН ТӨЛӨӨ
            </p>
            <h1>
              Жижиг үйлдэл.
              <br />
              <em>Том өөрчлөлт.</em>
            </h1>
            <p className="hero-copy">
              Бидний өнөөдрийн сонголт маргаашийн дэлхийг бүтээнэ.
              <br className="desktop-break" /> Ногоон ирээдүйг хамтдаа эхлүүлье.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#join">
                Бидэнтэй нэгдэх <span aria-hidden="true">↗</span>
              </a>
              <a className="text-link light-link" href="#about">
                Бидний тухай <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span className="note-line" />
            <span>Өнөөдөр эхэл. Ирээдүйд нөлөөл.</span>
          </div>
          <div className="hero-index">01 — 03</div>
        </section>

        <section className="impact-strip" aria-label="EcoClub-ийн үзүүлэлт">
          <div className="page-width impact-inner">
            <p className="impact-intro">ХАМТДАА БҮТЭЭСЭН<br />ӨӨРЧЛӨЛТ</p>
            <div className="impact-stat">
              <strong>1,200<span>+</span></strong>
              <span>НЭГДСЭН ЗАЛУУС</span>
            </div>
            <div className="impact-stat">
              <strong>3,500<span>+</span></strong>
              <span>ТАРЬСАН МОД</span>
            </div>
            <div className="impact-stat">
              <strong>24</strong>
              <span>ЗОХИОН БАЙГУУЛСАН АЯН</span>
            </div>
            <div className="impact-stamp" aria-hidden="true">
              <LeafMark />
              <span>ACT<br />LOCAL</span>
            </div>
          </div>
        </section>

        <section className="about section-pad page-width" id="about">
          <div className="about-visual">
            <div className="about-image" role="img" aria-label="Залуу сайн дурынхан мод тарьж буй нь" />
            <div className="about-caption">
              <LeafMark />
              <span>НЭГ ҮЙЛДЭЛ<br />НЭГ ИРЭЭДҮЙ</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span /> БИДНИЙ ТУХАЙ</p>
            <h2>Байгаль дэлхийд<br />хайраа <em>үйлдлээр.</em></h2>
            <p className="body-copy">
              EcoClub бол байгальд ээлтэй амьдралын хэв маягийг түгээж,
              бодит өөрчлөлт бүтээхээр нэгдсэн залуусын хамт олон. Бид том
              өөрчлөлт жижиг алхмаас эхэлдэг гэдэгт итгэдэг.
            </p>
            <p className="body-copy">
              Хамтдаа мод тарьж, хогоо ангилж, мэдлэгээ хуваалцсанаар илүү
              ногоон маргаашийг өнөөдрөөс бүтээнэ.
            </p>
            <a className="text-link dark-link" href="#initiatives">
              Бидний ажлуудтай танилцах <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="initiatives section-pad" id="initiatives">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> БИД ЮУ ХИЙДЭГ ВЭ?</p>
                <h2>Өөрчлөлт <em>эндээс</em> эхэлнэ.</h2>
              </div>
              <p className="heading-note">Санаа бүр үйлдэл болоход,<br />ирээдүй илүү ногоон болно.</p>
            </div>
            <div className="initiative-grid">
              {initiatives.map((item) => (
                <article className={`initiative-card ${item.tone}`} key={item.number}>
                  <div className="card-top">
                    <span className="card-number">{item.number} / 03</span>
                    <span className="card-icon" aria-hidden="true">{item.icon}</span>
                  </div>
                  <div>
                    <span className="card-label">{item.label}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                  <a href="#events" aria-label={`${item.title} санаачилгын эвентүүд`} className="card-arrow">↗</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="events section-pad page-width" id="events">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> ХАМТДАА ХИЙЦГЭЭЕ</p>
              <h2>Удахгүй болох <em>эвентүүд.</em></h2>
            </div>
            <a className="text-link dark-link" href="#join">
              Бүх эвент <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="event-list">
            {events.map((event) => (
              <article className="event-row" key={event.title}>
                <div className="event-date">
                  <strong>{event.day}</strong>
                  <span>{event.month}</span>
                </div>
                <div className="event-title">
                  <span className="event-tag">{event.tag}</span>
                  <h3>{event.title}</h3>
                </div>
                <p className="event-detail">{event.detail}</p>
                <a className="event-arrow" href="#join" aria-label={`${event.title} эвентэд нэгдэх`}>↗</a>
              </article>
            ))}
          </div>
        </section>

        <section className="join-section" id="join">
          <div className="join-decoration" aria-hidden="true"><LeafMark /></div>
          <div className="page-width join-layout">
            <div className="join-copy">
              <p className="eyebrow"><span /> ЧИ БИДЭНТЭЙ НЭГДЭХ ҮҮ?</p>
              <h2>Сайн сайхан<br />өөрчлөлтийн <em>нэг хэсэг бол.</em></h2>
              <p className="join-description">
                Чиний жижиг оролцоо бидний хамтын том өөрчлөлт. Мэдээллээ
                үлдээгээрэй, удахгүй холбогдоно.
              </p>
              <div className="join-perks">
                <span><b>✓</b> Урам зоригтой хамт олон</span>
                <span><b>✓</b> Бодит үйл ажиллагаанд оролцох</span>
              </div>
            </div>
            <JoinForm />
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="page-width footer-inner">
          <a className="brand footer-brand" href="#home">
            <span className="brand-mark"><LeafMark /></span>
            <span className="brand-name">eco<span>club</span></span>
          </a>
          <p>Өнөөдөр эхэл. Ирээдүйд нөлөөл.</p>
          <span className="copyright">© 2026 ECOCLUB · УЛААНБААТАР</span>
        </div>
      </footer>
    </>
  );
}
