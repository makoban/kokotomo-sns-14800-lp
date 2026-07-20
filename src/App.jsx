import { useState } from "react";
import {
  FaArrowRight,
  FaCalendarCheck,
  FaCamera,
  FaCheck,
  FaCirclePlay,
  FaClock,
  FaHashtag,
  FaImage,
  FaInstagram,
  FaLayerGroup,
  FaLine,
  FaMusic,
  FaPaperPlane,
  FaPenNib,
  FaScissors,
  FaWandMagicSparkles,
} from "react-icons/fa6";

const LINE_URL = "https://lin.ee/rMvcur9";

const sourceClips = [
  {
    label: "01",
    title: "極上の肉盛り合わせ",
    src: "./assets/reel-meat-source-01-v2.mp4",
    poster: "./assets/reel-meat-source-01-v2-poster.jpg",
  },
  {
    label: "02",
    title: "濃厚チーズリゾット",
    src: "./assets/reel-meat-source-02-v2.mp4",
    poster: "./assets/reel-meat-source-02-v2-poster.jpg",
  },
];

const features = [
  [FaScissors, "動画編集"],
  [FaImage, "画像加工"],
  [FaMusic, "音楽"],
  [FaPenNib, "テロップ"],
  [FaWandMagicSparkles, "投稿文"],
  [FaHashtag, "ハッシュタグ"],
];

const faqs = [
  [
    "どんな写真や動画を送ればいいですか？",
    "スマートフォンで撮った写真や短い動画を、そのままLINEへ送ってください。料理、施術、商品、店内、スタッフ紹介など、日々の店舗素材を活用できます。複数の動画をまとめて送ることもできます。",
  ],
  [
    "複数の動画を1本のリールにできますか？",
    "はい。送られた複数素材をAIが分析し、見どころを選んで1本の縦型動画に編集します。音楽、カット、テロップまでプランに含まれます。",
  ],
  [
    "本当に毎日投稿してもらえますか？",
    "1日1投稿の運用を前提に、送られた素材からAIが投稿準備を進めます。素材不足や連携状況などで投稿できない場合の扱いは、導入時に運用ルールをご案内します。",
  ],
  [
    "InstagramやLINEの設定が不安です。",
    "初期設定からテスト投稿までサポートします。InstagramやLINE公式アカウントをまだ十分に運用できていない店舗もご相談いただけます。",
  ],
];

function CtaButton({ compact = false, light = false }) {
  return (
    <a
      className={`cta-button${compact ? " cta-button--compact" : ""}${light ? " cta-button--light" : ""}`}
      href={LINE_URL}
      target="_blank"
      rel="noreferrer"
      aria-label="LINEでココトモSNSの導入を無料相談する"
    >
      <FaLine aria-hidden="true" />
      <span>LINEで無料相談</span>
      <FaArrowRight className="cta-button__arrow" aria-hidden="true" />
    </a>
  );
}

function Brand() {
  return (
    <a className="brand" href="#top" aria-label="ココトモSNS トップへ">
      <img
        className="brand__logo"
        src="./assets/brand/kokotomo-sns-logo-v1.png"
        alt="ココトモSNS"
      />
    </a>
  );
}

export function App() {
  const [activeSource, setActiveSource] = useState(0);
  const selectedSource = sourceClips[activeSource];

  return (
    <main id="top">
      <header className="site-header">
        <div className="site-header__inner">
          <Brand />
          <nav aria-label="ページ内ナビゲーション">
            <a href="#flow">使い方</a>
            <a href="#examples">編集デモ</a>
            <a href="#price">料金</a>
          </nav>
          <CtaButton compact />
        </div>
      </header>

      <section className="hero section-shell" aria-labelledby="hero-title">
        <picture className="hero__picture">
          <source media="(max-width: 700px)" srcSet="./assets/hero-brand-mobile-v3.png" />
          <img
            className="hero__image"
            src="./assets/hero-brand-desktop-v3.png"
            alt="インスタ投稿をAIで自動化しませんか？ LINEで送るだけのココトモSNS。写真も動画も、編集から毎日投稿まで全部入り。"
            fetchPriority="high"
          />
        </picture>
        <h1 id="hero-title" className="visually-hidden">
          インスタ投稿をAIで自動化しませんか？ LINEで送るだけのココトモSNS
        </h1>
        <div className="hero__content">
          <p className="hero__lead">
            <span className="keep">写真も複数の動画も、LINEへ送るだけ。</span>
            <span className="keep">AIが内容を見極め、100種のテンプレートから編集。</span>
            <span className="keep">音楽・テロップ・投稿文まで整えます。</span>
          </p>
          <div className="hero__quick-offer" aria-label="月額14,800円税込、1日1投稿、動画・画像加工込み">
            <span>月額</span>
            <strong>14,800<small>円（税込）</small></strong>
            <div><b>1日1投稿</b><b>動画・画像加工込み</b></div>
          </div>
          <div className="hero__cta-block">
            <CtaButton />
            <p className="hero__note">初期設定・テスト投稿もサポートします。</p>
          </div>
        </div>
      </section>

      <section className="proof-band" aria-label="ココトモSNSの価値">
        <div className="container proof-band__inner">
          <div><FaClock aria-hidden="true" /><span>投稿準備</span><strong>月15時間削減</strong></div>
          <div><FaLayerGroup aria-hidden="true" /><span>編集テンプレート</span><strong>100種類</strong></div>
          <div><FaCalendarCheck aria-hidden="true" /><span>運用ペース</span><strong>1日1投稿</strong></div>
        </div>
      </section>

      <section className="problem section" aria-labelledby="problem-title">
        <div className="container problem__frame">
          <div className="problem__intro">
            <h2 id="problem-title" className="visually-hidden">投稿準備の15時間を、接客と売上の時間へ。</h2>
            <img
              className="problem__banner"
              src="./assets/time-value-banner-v2.png"
              alt="投稿準備の15時間を、接客と売上の時間へ。30分かける30日で月15時間。LINEに送ったあとの編集・文章・投稿をAIに任せる。"
              loading="lazy"
            />
            <p>
              <span className="keep">撮影後に残る編集、文章、ハッシュタグ、投稿作業。</span>
              <span className="keep">ココトモSNSは、その“あと全部”を引き受けます。</span>
            </p>
          </div>
          <div className="problem__lists">
            <article>
              <p>これまで</p>
              <ul>
                <li>素材を選ぶ</li>
                <li>動画をつなぐ</li>
                <li>文字と音楽を入れる</li>
                <li>投稿文を考える</li>
              </ul>
            </article>
            <FaArrowRight aria-hidden="true" />
            <article className="problem__answer">
              <p>これから</p>
              <strong>LINEに送るだけ</strong>
              <span>空いた時間を、接客・仕込み・お店づくりへ。</span>
            </article>
          </div>
        </div>
      </section>

      <section id="flow" className="flow section" aria-labelledby="flow-title">
        <div className="container">
          <p className="section-kicker section-kicker--center">HOW IT WORKS</p>
          <h2 id="flow-title" className="section-title"><span className="phrase">送信から投稿まで、</span><span className="phrase"><em>たった3ステップ。</em></span></h2>
          <div className="steps">
            <article className="step-card">
              <span className="step-card__number">01</span>
              <FaCamera aria-hidden="true" />
              <h3>いつものスマホで撮る</h3>
              <p>写真1枚でも、複数の短い動画でもOK。特別な撮影機材はいりません。</p>
            </article>
            <FaArrowRight className="steps__arrow" aria-hidden="true" />
            <article className="step-card step-card--green">
              <span className="step-card__number">02</span>
              <FaLine aria-hidden="true" />
              <h3>LINEにまとめて送る</h3>
              <p>使い慣れたLINEへ素材を送信。細かな編集指示がなくても進められます。</p>
            </article>
            <FaArrowRight className="steps__arrow" aria-hidden="true" />
            <article className="step-card">
              <span className="step-card__number">03</span>
              <FaInstagram aria-hidden="true" />
              <h3>AI編集で毎日投稿</h3>
              <p>内容に合うテンプレートを選び、動画・画像・文章を投稿用に整えます。</p>
            </article>
          </div>
          <figure className="workflow-figure">
            <span className="workflow-figure__label">LINE → AI EDIT → INSTAGRAM</span>
            <img
              src="./assets/workflow-line-ai-instagram.png"
              alt="料理を撮影し、LINEへ送り、AIがInstagramリールに編集する流れ"
              loading="lazy"
            />
            <figcaption>撮影した素材が、投稿できるクリエイティブへ。</figcaption>
          </figure>
        </div>
      </section>

      <section id="examples" className="examples section" aria-labelledby="examples-title">
        <div className="container">
          <p className="section-kicker section-kicker--gold section-kicker--center">REAL EDITING DEMO</p>
          <h2 id="examples-title" className="visually-hidden">2本の料理動画から1本の完成リールへ</h2>
          <img
            className="examples__lettering"
            src="./assets/lettering-two-to-one-v2.png"
            alt="2本の料理動画から、1本の完成リールへ。AIが見どころをつなぎ、音楽とテロップを追加。"
            loading="lazy"
          />
          <div className="demo-meta" aria-label="編集デモ情報">
            <span>Instagram実投稿デモ素材</span>
            <strong>2 CLIPS</strong>
            <strong>8 SEC</strong>
            <strong>9:16 REEL</strong>
          </div>

          <div className="demo-stage">
            <div className="source-console">
              <div className="demo-heading">
                <span>INPUT</span>
                <div><strong>送られた2本の料理動画</strong><small>サムネイルを選ぶと元動画を確認できます</small></div>
              </div>
              <div className="source-console__body">
                <figure className="source-player">
                  <video
                    key={selectedSource.src}
                    src={selectedSource.src}
                    poster={selectedSource.poster}
                    controls
                    playsInline
                    preload="metadata"
                  />
                  <figcaption><span>{selectedSource.label}</span>{selectedSource.title}</figcaption>
                </figure>
                <div className="source-thumbs" role="tablist" aria-label="元動画を選ぶ">
                  {sourceClips.map((clip, index) => (
                    <button
                      key={clip.src}
                      type="button"
                      role="tab"
                      aria-selected={activeSource === index}
                      className={activeSource === index ? "is-active" : ""}
                      onClick={() => setActiveSource(index)}
                    >
                      <img src={clip.poster} alt="" loading="lazy" />
                      <span>{clip.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="demo-process" aria-label="AIが自動編集">
              <FaWandMagicSparkles aria-hidden="true" />
              <strong>AI EDIT</strong>
              <span>見どころ選定</span>
              <span>カット編集</span>
              <span>音楽・テロップ</span>
              <FaArrowRight aria-hidden="true" />
            </div>

            <figure className="final-reel">
              <div className="demo-heading">
                <span>OUTPUT</span>
                <div><strong>完成した1本のリール</strong><small>音楽・テロップ・構成まで編集済み</small></div>
              </div>
              <div className="final-reel__phone">
                <video
                  src="./assets/reel-meat-final-v2.mp4"
                  poster="./assets/reel-meat-final-v2-poster.jpg"
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
              <figcaption>肉盛り合わせとチーズリゾットの2本を、8秒の縦型リールへ。</figcaption>
            </figure>
          </div>

          <div className="feature-ribbon" aria-label="プランに含まれる機能">
            {features.map(([Icon, label]) => (
              <span key={label}><Icon aria-hidden="true" />{label}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="industries section" aria-labelledby="industries-title">
        <div className="container industries__grid">
          <div className="industries__copy">
            <p className="section-kicker">FOR LOCAL BUSINESS</p>
            <h2 id="industries-title"><span className="phrase">お店の空気まで、</span><span className="phrase"><em>投稿にする。</em></span></h2>
            <p>料理の湯気、施術の丁寧さ、スタッフの笑顔。業種ごとの“伝わる見せ方”をAIが選びます。</p>
            <div className="industry-labels" aria-label="対象業種">
              <span>カフェ・飲食店</span>
              <span>レストラン・居酒屋</span>
              <span>美容室・ヘアサロン</span>
              <span>ネイル・エステ</span>
            </div>
          </div>
          <figure className="industries__visual">
            <img src="./assets/industries-mosaic.png" alt="カフェ、レストラン、美容室、ネイルサロンで働く店舗スタッフ" loading="lazy" />
          </figure>
        </div>
      </section>

      <section id="price" className="price section" aria-labelledby="price-title">
        <div className="container price__frame">
          <div className="price__visual">
            <p className="section-kicker section-kicker--gold">ALL-IN-ONE PLAN</p>
            <h2 id="price-title"><span className="phrase">毎日投稿に必要なもの、</span><span className="phrase"><em>すべて込み。</em></span></h2>
            <img
              src="./assets/price-plaque-14800.png"
              alt="月額14,800円税込、1日1投稿、動画・画像加工込み"
              loading="lazy"
            />
          </div>
          <div className="price__details">
            <p className="price__plain">月額<strong>14,800円</strong>（税込）の1プランです。</p>
            <ul>
              <li><FaCheck aria-hidden="true" />Instagramへ1日1投稿</li>
              <li><FaCheck aria-hidden="true" />複数動画を1本に編集</li>
              <li><FaCheck aria-hidden="true" />画像加工・動画編集</li>
              <li><FaCheck aria-hidden="true" />音楽・テロップ追加</li>
              <li><FaCheck aria-hidden="true" />投稿文・ハッシュタグ作成</li>
              <li><FaCheck aria-hidden="true" />100種の編集テンプレート</li>
            </ul>
            <CtaButton light />
            <small>ご契約前に、現在の運用状況をLINEで確認します。</small>
          </div>
        </div>
      </section>

      <section className="onboarding section" aria-labelledby="onboarding-title">
        <div className="container">
          <p className="section-kicker section-kicker--center">START SUPPORT</p>
          <h2 id="onboarding-title" className="section-title"><span className="phrase">初めてでも、</span><span className="phrase"><em>3ステップで運用開始。</em></span></h2>
          <div className="onboarding__steps">
            <article><span>01</span><FaWandMagicSparkles aria-hidden="true" /><h3>初期設定サポート</h3><p>アカウントと投稿方針を一緒に確認します。</p></article>
            <article><span>02</span><FaCirclePlay aria-hidden="true" /><h3>テスト投稿</h3><p>実際の素材で仕上がりと流れを確認します。</p></article>
            <article><span>03</span><FaPaperPlane aria-hidden="true" /><h3>運用開始</h3><p>LINEから素材を送り、毎日投稿を始めます。</p></article>
          </div>
        </div>
      </section>

      <section className="faq section" aria-labelledby="faq-title">
        <div className="container faq__inner">
          <div>
            <p className="section-kicker">FAQ</p>
            <h2 id="faq-title"><span className="phrase">始める前の疑問に、</span><span className="phrase"><em>お答えします。</em></span></h2>
          </div>
          <div className="faq__list">
            {faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta section-shell" aria-labelledby="final-title">
        <img src="./assets/hero-rich-multiclip.png" alt="" loading="lazy" />
        <div className="final-cta__panel">
          <img
            className="final-cta__lettering"
            src="./assets/final-cta-lettering-v2.png"
            alt=""
            loading="lazy"
          />
          <h2 id="final-title" className="visually-hidden">SNS担当を雇う前に、AIに任せてみませんか。</h2>
          <p>動画も画像も全部入り。月額14,800円で、Instagramを毎日の集客資産へ。</p>
          <CtaButton light />
        </div>
      </section>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <Brand />
          <div>
            <a href="https://kokotomo-sns.bantex.jp/" target="_blank" rel="noreferrer">サービスサイト</a>
            <a href="https://www.bantex.jp/" target="_blank" rel="noreferrer">運営会社</a>
          </div>
          <small>© 株式会社バンテックス</small>
        </div>
      </footer>

      <div className="mobile-cta" aria-label="スマートフォン用固定相談ボタン">
        <CtaButton compact />
      </div>
    </main>
  );
}
