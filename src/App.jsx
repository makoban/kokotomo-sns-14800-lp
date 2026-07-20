import { useState } from "react";
import {
  FaArrowRight,
  FaCalendarCheck,
  FaCamera,
  FaCheck,
  FaCirclePlay,
  FaClock,
  FaComments,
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
    title: "宝箱オープン",
    src: "./assets/reel-source-treasure-web.mp4",
    poster: "./assets/reel-source-treasure-poster.jpg",
  },
  {
    label: "02",
    title: "網焼き",
    src: "./assets/reel-source-grill-web.mp4",
    poster: "./assets/reel-source-grill-poster.jpg",
  },
  {
    label: "03",
    title: "肉寿司",
    src: "./assets/reel-source-nikuzushi-web.mp4",
    poster: "./assets/reel-source-nikuzushi-poster.jpg",
  },
  {
    label: "04",
    title: "木箱の肉",
    src: "./assets/reel-source-woodbox-web.mp4",
    poster: "./assets/reel-source-woodbox-poster.jpg",
  },
  {
    label: "05",
    title: "金粉の仕上げ",
    src: "./assets/reel-source-gold-web.mp4",
    poster: "./assets/reel-source-gold-poster.jpg",
  },
  {
    label: "06",
    title: "黒箱の演出",
    src: "./assets/reel-source-blackbox-web.mp4",
    poster: "./assets/reel-source-blackbox-poster.jpg",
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
      <span className="brand__mark"><FaComments aria-hidden="true" /></span>
      <span>
        <strong>ココトモSNS</strong>
        <small>株式会社バンテックス</small>
      </span>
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
        <img
          className="hero__image"
          src="./assets/hero-rich-multiclip.png"
          alt="複数の店舗動画がAI編集で1本のInstagramリールになるイメージ"
          fetchPriority="high"
        />
        <div className="hero__content">
          <p className="eyebrow">店舗向け Instagram 毎日投稿サービス</p>
          <h1 id="hero-title">
            投稿準備の<span>15時間</span>を、<br />
            接客と売上の時間へ。
          </h1>
          <img
            className="hero__lettering"
            src="./assets/lettering-line-ai.png"
            alt="LINEで送るだけ。あとはAI。毎日、Instagramへ。"
          />
          <p className="hero__lead">
            写真も複数の動画も、LINEへ送るだけ。AIが内容を見極め、100種のテンプレートから編集。音楽・テロップ・投稿文まで整えます。
          </p>
          <div className="hero__quick-offer" aria-label="月額14,800円税込、1日1投稿、動画・画像加工込み">
            <span>月額</span>
            <strong>14,800<small>円（税込）</small></strong>
            <div><b>1日1投稿</b><b>動画・画像加工込み</b></div>
          </div>
          <CtaButton />
          <p className="hero__note">初期設定・テスト投稿もサポートします。</p>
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
            <p className="section-kicker">投稿のために、お店の時間を使わない。</p>
            <h2 id="problem-title">30分の投稿準備を、<br /><em>毎日ゼロへ。</em></h2>
            <p>撮影後に残る編集、文章、ハッシュタグ、投稿作業。ココトモSNSは、その“あと全部”を引き受けます。</p>
          </div>
          <div className="problem__equation" aria-label="30分かける30日で月15時間を削減">
            <span>30<small>分</small></span>
            <b>×</b>
            <span>30<small>日</small></span>
            <b>＝</b>
            <strong>15<small>時間</small></strong>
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
          <h2 id="flow-title" className="section-title">送信から投稿まで、<br /><em>たった3ステップ。</em></h2>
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
          <h2 id="examples-title" className="visually-hidden">6本の素材から1本の完成リールへ</h2>
          <img
            className="examples__lettering"
            src="./assets/lettering-six-to-one.png"
            alt="6本の素材から、1本の完成リールへ。AIが見どころを選び、音楽とテロップで編集。"
            loading="lazy"
          />
          <div className="demo-meta" aria-label="編集デモ情報">
            <span>2026.7.17 投稿デモ素材</span>
            <strong>6 CLIPS</strong>
            <strong>14 SEC</strong>
            <strong>9:16 REEL</strong>
          </div>

          <div className="demo-stage">
            <div className="source-console">
              <div className="demo-heading">
                <span>INPUT</span>
                <div><strong>送られた6本の素材</strong><small>サムネイルを選ぶと元動画を確認できます</small></div>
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
                  src="./assets/reel-demo-final-20260717-web.mp4"
                  poster="./assets/reel-final-poster.jpg"
                  controls
                  playsInline
                  preload="metadata"
                />
              </div>
              <figcaption>複数素材を、世界観のある14秒の縦型リールへ。</figcaption>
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
            <h2 id="industries-title">お店の空気まで、<br /><em>投稿にする。</em></h2>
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
            <h2 id="price-title">毎日投稿に必要なもの、<br /><em>すべて込み。</em></h2>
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
          <h2 id="onboarding-title" className="section-title">初めてでも、<br /><em>3ステップで運用開始。</em></h2>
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
            <h2 id="faq-title">始める前の疑問に、<br /><em>お答えします。</em></h2>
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
          <p className="section-kicker section-kicker--gold">KOKOTOMO SNS</p>
          <h2 id="final-title">SNS担当を雇う前に、<br /><em>AIに任せてみませんか。</em></h2>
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
