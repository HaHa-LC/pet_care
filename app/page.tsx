import Image from "next/image";
import { ArrivalTimePlanner } from "@/components/arrival-time-planner";
import { GalleryCarousel } from "@/components/gallery-carousel";
import { Reveal } from "@/components/reveal";

const services = [
  {
    icon: "🛁",
    title: "精致洗护",
    description:
      "包含梳毛开结、双重清洁、护毛素护理、吹干蓬松和脚底修整，让毛发更顺更轻盈。",
  },
  {
    icon: "✂️",
    title: "造型美容",
    description:
      "针对泰迪、比熊、博美等常见犬种提供脸部修圆、脚线清理与整体体态比例调整。",
  },
  {
    icon: "🌿",
    title: "专项护理",
    description:
      "提供除味净肤、去浮毛、肉垫滋润、口周清洁和猫咪舒缓清洁等更细致的护理项目。",
  },
];

const pricing = [
  {
    title: "小型犬基础洗护",
    description: "适合 10kg 内宠物，含洗澡、吹干、基础清洁与香氛整理。",
    cost: "¥88 起",
  },
  {
    title: "中大型犬精致护理",
    description: "含深层清洁、毛发护理、趾甲修整与泪痕局部打理。",
    cost: "¥138 起",
  },
  {
    title: "猫咪低应激洗护",
    description: "一对一预约制，包含轻柔洗护、烘干安抚和脱毛梳理。",
    cost: "¥168 起",
  },
  {
    title: "全身修剪美容套餐",
    description: "洗护 + 造型修剪 + 耳道清洁 + 口周修整",
    cost: "¥228 起",
    compact: true,
  },
];

const memberBenefits = [
  "每月 1 次洗护 9 折",
  "生日月赠送肉垫护理",
  "复购可享专属接送时段",
  "护理记录持续跟踪提醒",
];

const gallerySlides = [
  {
    title: "前台接待区",
    description: "明亮的前台、陈列区和舒适座位，让进店登记和等候过程更放松也更有好感。",
    image: "/assets/store-reception.png",
    alt: "前台接待与等候区",
  },
  {
    title: "洗护护理区",
    description: "玻璃分区让洗护过程更清晰可见，空间保持整洁有序，也更让宠主放心。",
    image: "/assets/store-wash-zone.png",
    alt: "透明洗护区域",
  },
  {
    title: "美容造型区",
    description: "充足灯光、专业台面和顺手工具，让修剪、吹整和收尾细节都更稳定到位。",
    image: "/assets/store-styling-zone.png",
    alt: "美容造型区域",
  },
];

const galleryNotes = [
  {
    title: "前台接待区",
    description: "温暖木色和柔和座位让到店的第一感受更整洁、更舒服，也不会显得有距离感。",
  },
  {
    title: "洗护护理区",
    description: "可视化设备、毛巾与操作台布局，突出干净、规范和让人安心的护理流程。",
  },
  {
    title: "美容造型区",
    description: "这里负责修剪、吹整与造型收尾，也是宠主最容易直观看到精致变化的区域。",
  },
];

const reviews = [
  "“我家比熊很怕吹风，这里美容师会先安抚再慢慢烘，出来以后蓬松得像一团棉花。”",
  "“第一次带猫洗澡本来特别紧张，结果整个过程很温柔，店里还会提前说明步骤，心里很踏实。”",
  "“不是那种赶流水线的店，修毛和脚底都处理得很仔细，回家两天以后还是香香的。”",
];

const reviewAuthors = ["林女士 · 宠主", "赵先生 · 宠主", "陈女士 · 宠主"];

export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a href="#top" className="brand" aria-label="爪爪泡泡首页">
            <span className="brand-mark">🐾</span>
            <span>爪爪泡泡 Pet Spa</span>
          </a>
          <nav className="nav-links" aria-label="页面导航">
            <a href="#services">服务项目</a>
            <a href="#pricing">价格套餐</a>
            <a href="#gallery">门店氛围</a>
            <a href="#reviews">客户评价</a>
            <a href="#contact">预约到店</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <Reveal className="hero-copy">
              <>
                <span className="eyebrow">温柔洗护 · 精细美容 · 让毛孩子香香回家</span>
                <h1>
                  把洗澡这件小事
                  <br />
                  做成宠物也会期待的仪式感
                </h1>
                <p>
                  我们为猫咪和狗狗准备了分区洗护、低敏护理产品、烘干安抚流程和一对一服务节奏，
                  从进门到离店，每一步都更安心、更干净，也更体面。
                </p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#contact">
                    立即预约
                  </a>
                  <a className="button button-secondary" href="#pricing">
                    查看套餐
                  </a>
                </div>
                <div className="hero-meta">
                  <div className="meta-card">
                    <strong>1200+</strong>
                    <span>累计洗护服务宠物家庭</span>
                  </div>
                  <div className="meta-card">
                    <strong>4.9 分</strong>
                    <span>本地宠主真实口碑评价</span>
                  </div>
                  <div className="meta-card">
                    <strong>7 天</strong>
                    <span>会员香氛护理回访关怀</span>
                  </div>
                </div>
              </>
            </Reveal>

            <Reveal className="hero-visual">
              <>
                <div className="shape-card main-visual">
                  <div className="pet-illustration" aria-hidden="true"></div>
                  <div className="visual-caption">
                    <div>
                      <strong>轻奢宠物洗护空间</strong>
                      <p>分犬猫护理区、透明操作区与舒缓等候区，尽量减少宠物紧张与交叉打扰。</p>
                    </div>
                    <span>营业时间 10:00 - 21:00</span>
                  </div>
                </div>
                <div className="shape-card floating-tag">
                  <strong>低敏护理用品</strong>
                  <span>选用温和配方，适合日常清洁与换季护理。</span>
                </div>
                <div className="shape-card floating-note">
                  <strong>首次到店福利</strong>
                  <span>新客立减 30 元，并赠送耳道基础清洁与指甲修剪。</span>
                </div>
              </>
            </Reveal>
          </div>
          <div className="container">
            <Reveal className="hero-booking">
              <ArrivalTimePlanner variant="light" />
            </Reveal>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <span className="eyebrow">核心服务</span>
                <h2>从基础洗护到毛发细修，一站式安排妥当</h2>
                <p>不是简单冲洗，而是根据毛发长度、皮肤状态和宠物性格，安排不同的清洁、吹整与舒缓节奏。</p>
              </div>
            </Reveal>
            <div className="cards-3">
              {services.map((service) => (
                <Reveal key={service.title}>
                  <article className="card">
                    <div className="icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing">
          <div className="container price-grid">
            <Reveal>
              <div className="section-head">
                <div>
                  <span className="eyebrow">价格套餐</span>
                  <h2>清晰透明，不做模糊加价</h2>
                  <p>以下价格适用于常规体型宠物，超长毛、严重打结或特殊护理需求会在操作前单独说明。</p>
                </div>
              </div>
              <div className="price-table">
                {pricing.map((item) => (
                  <div key={item.title} className="price-row">
                    <div>
                      <strong>{item.title}</strong>
                      {item.compact ? <small>{item.description}</small> : <span>{item.description}</span>}
                    </div>
                    <div className="cost">{item.cost}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <aside className="highlight-panel">
                <span className="eyebrow eyebrow-inverse">会员权益</span>
                <h2>成为泡泡会员</h2>
                <p>适合需要规律洗护的宠物家庭。按月储值更划算，预约优先，护理记录也会更完整。</p>
                <div className="check-list">
                  {memberBenefits.map((benefit) => (
                    <div key={benefit}>{benefit}</div>
                  ))}
                </div>
              </aside>
            </Reveal>
          </div>
        </section>

        <section id="gallery">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <span className="eyebrow">门店氛围</span>
                <h2>干净、明亮，也给宠主一点松弛感</h2>
                <p>我们希望宠物洗护店不只是功能空间，也能让等待、接送和咨询都变得更舒服。</p>
              </div>
            </Reveal>
            <div className="gallery">
              <GalleryCarousel slides={gallerySlides} notes={galleryNotes} />
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="container">
            <Reveal className="section-head">
              <div>
                <span className="eyebrow">客户评价</span>
                <h2>宠主在意的，不只是洗得干不干净</h2>
                <p>更多时候，是宠物愿不愿意来第二次，是离店后摸起来的手感，以及整个过程是否被认真对待。</p>
              </div>
            </Reveal>
            <div className="testimonials">
              {reviews.map((review, index) => (
                <Reveal key={review}>
                  <article className="quote">
                    <p>{review}</p>
                    <strong>{reviewAuthors[index]}</strong>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="cta" id="contact">
          <div className="container">
            <div className="location-layout">
              <Reveal>
                <div className="cta-panel">
                  <div>
                    <span className="eyebrow eyebrow-inverse">预约到店</span>
                    <h2>下一次来店护理，也可以轻松、清爽又有仪式感</h2>
                    <p>
                      门店地址：上海市宜川路街道陕西北路1620号
                      <br />
                      电话：400-888-2026 · 微信预约：PAWSPA2026
                    </p>
                    <div className="location-notes">
                      <span className="location-tag">地图标记门店</span>
                      <span className="location-tag">可直接导航到店</span>
                      <span className="location-tag">宠物友好到店体验</span>
                    </div>
                    <div className="cta-actions">
                      <a className="button button-secondary" href="tel:4008882026">
                        电话预约
                      </a>
                      <a className="button button-ghost" href="#top">
                        回到上方选时间
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="map-card" aria-label="门店地图示意">
                  <div className="map-card-media">
                    <Image
                      src="/assets/store-location-map.png"
                      alt="上海市宜川路街道陕西北路1620号门店位置图"
                      fill
                      sizes="(max-width: 960px) 100vw, 45vw"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-bar">
          <span>© 2026 爪爪泡泡 Pet Spa · 宠物洗护与美容单页展示</span>
          <span>适合直接作为门店宣传页或预约落地页使用</span>
        </div>
      </footer>
    </>
  );
}
