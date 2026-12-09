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
    day: "III",
    month: "САРЫН СҮҮЛИЙН БЯМБА",
    title: "Дэлхийн цаг",
    detail: "Гэрлээ нэг цаг унтрааж, байгальд ээлтэй сонголтоо хуваалцаарай.",
    tag: "ГУРАВДУГААР САР",
    href: "https://www.earthhour.org/",
  },
  {
    day: "22",
    month: "ЖИЛ БҮР",
    title: "Эх дэлхийн өдөр",
    detail: "Нутгийнхаа байгальд тустай нэг үйлдэл сонгон хамтдаа хэрэгжүүлээрэй.",
    tag: "ДӨРӨВДҮГЭЭР САР",
    href: "https://www.earthday.org/",
  },
  {
    day: "05",
    month: "ЖИЛ БҮР",
    title: "Дэлхийн байгаль орчны өдөр",
    detail: "НҮБ-ын Байгаль орчны хөтөлбөрийн дэлхий нийтийн уриалгад нэгдээрэй.",
    tag: "ЗУРГААДУГААР САР",
    href: "https://www.worldenvironmentday.global/",
  },
  {
    day: "IX",
    month: "ЕСДҮГЭЭР САРЫН 3 ДАХЬ БЯМБА",
    title: "Дэлхийн цэвэрлэгээний өдөр",
    detail: "Орон нутгийн цэвэрлэгээ, хог ангилан ялгах аянд оролцоорой.",
    tag: "ЕСДҮГЭЭР САР",
    href: "https://www.worldcleanupday.org/",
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

        <section className="world-dashboard section-pad page-width" id="planet">
          <div className="dashboard-heading">
            <div>
              <p className="eyebrow"><span /> ЭХ ДЭЛХИЙН ТӨЛӨВ</p>
              <h2>Манай дэлхий <em>одоо.</em></h2>
              <p className="dashboard-intro">
                Уур амьсгалын өөрчлөлт дэлхийн өнцөг булан бүрд мэдрэгдэж байна.
                Дэлхийн цаг уурын байгууллагын 2024 оны нэгтгэсэн хэмжилтийг эндээс хараарай.
              </p>
            </div>
            <span className="data-badge">2024 ОНЫ ДЭЛХИЙН ҮЗҮҮЛЭЛТ</span>
          </div>
          <div className="dashboard-grid">
            <article className="planet-card planet-temperature">
              <span className="planet-card-label">ДЭЛХИЙН ДУНДАЖ ТЕМПЕРАТУР</span>
              <strong>+1.55<small>°C</small></strong>
              <p>2024 он аж үйлдвэрийн өмнөх үеэс дунджаар 1.55°C дулаан, бүртгэгдсэн хамгийн халуун жил байв.</p>
              <a href="https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level" target="_blank" rel="noreferrer">
                WMO тайланг үзэх <span aria-hidden="true">↗</span>
              </a>
            </article>
            <article className="planet-card planet-carbon">
              <span className="planet-card-label">АГААР МАНДАЛ ДАХЬ CO₂</span>
              <strong>423.9<small> ppm</small></strong>
              <p>2024 оны дэлхийн дундаж CO₂ агууламж хэмжилтийн түүхэн дээд түвшинд хүрсэн.</p>
              <a href="https://wmo.int/news/media-centre/greenhouse-gas-concentrations-hit-record-high-again-2024" target="_blank" rel="noreferrer">
                WMO тайланг үзэх <span aria-hidden="true">↗</span>
              </a>
            </article>
            <aside className="planet-note">
              <div className="note-heading"><span aria-hidden="true">✳</span> ЮУ ӨӨРЧЛӨГДӨЖ БАЙНА ВЭ?</div>
              <p>Хэт халалт, ган, үер, ой хээрийн түймэр нь хүнс, ус, эрүүл мэнд, амьдрах орчинд эрсдэл үүсгэж байна.</p>
              <p className="source-note">
                2024 оны нэг жилийн температур +1.5°C-ийг давсан нь урт хугацааны Парисын хэлэлцээрийн босго давсан гэсэн үг биш. Эх сурвалж: Дэлхийн цаг уурын байгууллага (WMO).
              </p>
            </aside>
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
              <h2>Дэлхийгээ хамгаалах <em>өдрүүд.</em></h2>
            </div>
            <p className="events-intro">Жил бүрийн олон улсын аян, өдрүүдэд нэгдэж өөрийн орчиндоо бодит алхам хийгээрэй.</p>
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
                <a className="event-arrow" href={event.href} target="_blank" rel="noreferrer" aria-label={`${event.title} албан ёсны мэдээллийг нээх`}>↗</a>
              </article>
            ))}
          </div>
          <p className="event-disclaimer">Эдгээр нь олон улсын давтамжит өдрүүд бөгөөд орон нутгийн арга хэмжээний огноо, бүртгэл жил бүр өөрчлөгдөж болно.</p>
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
