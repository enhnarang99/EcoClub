import JoinForm from "@/components/join-form";
import EcoBroadcast from "@/components/eco-broadcast";
import PlasticRunner from "@/components/plastic-runner";
import SiteHeader from "@/components/site-header";

const activities = [
  {
    number: "01",
    status: "ОРОЛЦСОН",
    title: "Zero Cancer, Zero Carbon",
    description: "Бид энэ арга хэмжээнд оролцсон.",
    tone: "sage",
  },
  {
    number: "02",
    status: "ЭНЭ ЖИЛИЙН ТӨЛӨВЛӨГӨӨ",
    title: "Анги бүрт хуванцрын сав",
    description: "Дараагийн алхам: анги бүрт хуванцар сав хийх газар гаргах.",
    tone: "sand",
  },
  {
    number: "03",
    status: "ЦААШДЫН САНАА",
    title: "Цаас, савны ангилал",
    description: "Цаас, хуванцрыг тус тусад нь цуглуулах боломжийг судалж байна.",
    tone: "blue",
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
          <div className="hero-art" aria-hidden="true">
            <svg viewBox="0 0 360 360" fill="none">
              <circle cx="181" cy="181" r="137" fill="#DDE8C7" />
              <circle cx="181" cy="181" r="105" fill="#8CB4A1" />
              <path d="M92 150c20-17 33-15 44-5l12 18-16 17-28-2-12-28Zm91-61 24 11 8 24-19 16-22-12-4-23 13-16Zm44 105 27-9 23 14-5 25-26 9-21-16 2-23Zm-97 37 25-14 25 12 3 27-21 17-27-13-5-29Z" fill="#D5D99A" />
              <path d="M180 144c-2-31 13-51 40-62 1 27-11 48-40 62Zm-1 7c-23-23-45-24-69-10 18 21 41 25 69 10Zm2 0c18-22 39-27 65-17-14 23-36 31-65 17Z" fill="#557C54" />
              <path d="M181 145v39" stroke="#557C54" strokeWidth="5" strokeLinecap="round" />
              <circle cx="181" cy="181" r="137" stroke="#F8F7EF" strokeWidth="2" />
            </svg>
          </div>
          <div className="hero-content page-width">
            <p className="eyebrow hero-eyebrow">
              <span /> СУРГУУЛИЙН ЭКО КЛУБ
            </p>
            <h1>
              Сургуульдаа
              <br />
              <em>ногоон алхам.</em>
            </h1>
            <p className="hero-copy">
              Хогоо ангилах нь том ажил биш. Найзуудтайгаа хамт жижиг алхмаас эхэлье.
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
          <div className="hero-index"><LeafMark /> ЖИЖИГ АЛХАМ</div>
        </section>

        <EcoBroadcast />

        <PlasticRunner />

        <section className="waste-guide section-pad" id="sorting">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> ХОГОО АНГИЛЪЯ</p>
                <h2>Эхлээд <em>юуг хаана хийхээ</em><br />мэдчихье.</h2>
              </div>
              <p className="heading-note">Хаяхаасаа өмнө хоёр секунд бодоход л болно. Эргэлзвэл сургуулийнхаа ангилах савны тэмдэглэгээг шалгаарай.</p>
            </div>
            <div className="sorting-grid">
              <article className="sorting-card sorting-plastic">
                <span className="sorting-icon" aria-hidden="true">♻</span>
                <span className="sorting-label">ХУВАНЦАР САВ</span>
                <h3>Хоослоод, зайлаад.</h3>
                <p>Ундааны савыг шингэнгүй, боломжтой бол зайлаад хуванцрын саванд хийгээрэй. Тагийг нь салгах эсэхийг тухайн цэгийн заавраас хараарай.</p>
              </article>
              <article className="sorting-card sorting-paper">
                <span className="sorting-icon" aria-hidden="true">▤</span>
                <span className="sorting-label">ЦААС</span>
                <h3>Цэвэр, хуурай байлга.</h3>
                <p>Дэвтэр, сонин, цэвэр цаасаа тусад нь хураагаарай. Тос болсон эсвэл норсон цаасыг дахин боловсруулахад тохирохгүй байж болно.</p>
              </article>
              <article className="sorting-card sorting-food">
                <span className="sorting-icon" aria-hidden="true">◌</span>
                <span className="sorting-label">ХҮНСНИЙ ҮЛДЭГДЭЛ</span>
                <h3>Бусадтай нь бүү холь.</h3>
                <p>Боломжтой бол хоолны үлдэгдлийг дахивраас тусад нь хий. Танай сургууль тусгай савгүй бол багш эсвэл үйлчлэгчээс нь асуугаарай.</p>
              </article>
              <article className="sorting-card sorting-special">
                <span className="sorting-icon" aria-hidden="true">!</span>
                <span className="sorting-label">ЗАЙ, ЭЛЕКТРОНИК</span>
                <h3>Ердийн хог биш шүү.</h3>
                <p>Зай, жижиг электрон хэрэгслийг энгийн хогт бүү хий. Тусгай цуглуулах цэг хаана байдгийг том хүнээс асуугаарай.</p>
              </article>
            </div>
            <p className="sorting-note">Ангилах журам цэг бүрт өөр байж болно — эргэлзвэл хүлээн авах газрын зааврыг дагаарай.</p>
          </div>
        </section>

        <section className="about section-pad page-width" id="about">
          <div className="about-visual">
            <div className="about-image">
              <svg role="img" aria-label="Хуванцар цуглуулах сургуулийн сав" viewBox="0 0 300 300" fill="none">
                <path d="M150 52c-2-22 9-38 28-45 2 19-7 34-28 45Zm-2 2c-17-16-33-17-50-8 13 16 29 18 50 8Z" fill="#658A5C" />
                <path d="M149 52v26" stroke="#658A5C" strokeWidth="4" strokeLinecap="round" />
                <path d="M104 94h91l-9 154h-73l-9-154Z" fill="#78946F" />
                <path d="M96 82h107v19H96z" fill="#526F4E" />
                <path d="M125 120v102m26-102v102m26-102v102" stroke="#DDE8C7" strokeWidth="5" strokeLinecap="round" />
                <path d="M67 260h166" stroke="#A7B58E" strokeWidth="3" strokeLinecap="round" />
                <circle cx="75" cy="220" r="13" fill="#D6D9A2" />
                <circle cx="228" cy="190" r="9" fill="#D6D9A2" />
              </svg>
            </div>
            <div className="about-caption">
              <LeafMark />
              <span>СУРГУУЛЬ<br />БИДНИЙ ОРЧИН</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span /> БИДНИЙ ТУХАЙ</p>
            <h2>Бидний сургууль.<br /><em>Бидний алхам.</em></h2>
            <p className="body-copy">
              Бид сургууль дээрээ хэрэгтэй өөрчлөлтүүдийг найзуудтайгаа хамт туршиж үздэг. Эхний алхам маань хогоо зөв ангилж сурах.
            </p>
            <a className="text-link dark-link" href="#work">
              Бидний ажлыг харах <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="initiatives section-pad" id="work">
          <div className="page-width">
            <div className="section-heading">
              <div>
                <p className="eyebrow"><span /> БИДНИЙ АЖИЛ</p>
                <h2>Хийсэн ба <em>төлөвлөж буй.</em></h2>
              </div>
              <p className="heading-note">Бодит ажлаа, дараагийн санаанаасаа<br />ялгаж хуваалцъя.</p>
            </div>
            <div className="initiative-grid">
              {activities.map((item) => (
                <article className={`initiative-card ${item.tone}`} key={item.number}>
                  <div className="card-top">
                    <span className="card-number">{item.number}</span>
                    <span className="card-icon" aria-hidden="true"><LeafMark /></span>
                  </div>
                  <div>
                    <span className="card-label">{item.status}</span>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="join-section" id="join">
          <div className="join-decoration" aria-hidden="true"><LeafMark /></div>
          <div className="page-width join-layout">
            <div className="join-copy">
              <p className="eyebrow"><span /> ЧИ БИДЭНТЭЙ НЭГДЭХ ҮҮ?</p>
              <h2>Эко клубт<br /><em>нэгдээрэй.</em></h2>
              <p className="join-description">
                Маягтыг бөглөөд явуулчих. Юунд оролцмоор байгаагаа сонгоорой — бид тантай холбогдоно.
              </p>
              <div className="join-perks">
                <span><b>✓</b> Сургуулийнхаа орчинд туслах</span>
                <span><b>✓</b> Эко дадалд суралцах</span>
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
