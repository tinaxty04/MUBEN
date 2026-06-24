import { DISPLAY, BODY, useT, useRouter } from "../design-system/types";

const columns = [
  {
    heading: { en: "Archive", zh: "档案馆" },
    links: [
      { label: { en: "2024 Collection", zh: "2024年藏品" }, href: "#/collection" },
      { label: { en: "2023 Collection", zh: "2023年藏品" }, href: "#/collection" },
      { label: { en: "Sold Works", zh: "已售作品" }, href: "#/collection" },
      { label: { en: "Private Reservations", zh: "私人预约" }, href: "#/" },
    ],
  },
  {
    heading: { en: "Heritage", zh: "遗产" },
    links: [
      { label: { en: "Our Artisans", zh: "我们的艺人" }, href: "#/artisans" },
      { label: { en: "Craft Techniques", zh: "工艺技法" }, href: "#/journal" },
      { label: { en: "Village Origins", zh: "村庄起源" }, href: "#/journal" },
      { label: { en: "Provenance", zh: "溯源" }, href: "#/journal" },
    ],
  },
  {
    heading: { en: "Studio", zh: "工作室" },
    links: [
      { label: { en: "About Muben", zh: "关于木本" }, href: "#/about" },
      { label: { en: "The Journal", zh: "期刊" }, href: "#/journal" },
      { label: { en: "Press", zh: "媒体" }, href: "#/" },
      { label: { en: "Contact", zh: "联系我们" }, href: "#/" },
    ],
  },
];

export default function Footer() {
  const t = useT();
  const { navigate } = useRouter();

  return (
    <footer className="bg-[#111009] px-8 md:px-14 py-16 md:py-20 border-t border-[rgba(245,240,232,0.05)]">
      <div className="max-w-[1300px] mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-14 mb-14">
          <div className="col-span-2 md:col-span-1">
            <p className="text-[22px] tracking-[0.2em] italic mb-1" style={{ fontFamily: DISPLAY, color: "#F5F0E8" }}>木本</p>
            <p className="text-[8px] tracking-[0.5em] uppercase mb-5" style={{ fontFamily: BODY, color: "var(--accent)" }}>MUBEN</p>
            <p className="text-xs leading-loose max-w-[220px]" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.32)", lineHeight: "1.85" }}>
              {t({ en: "A cultural heritage textile house preserving the craft traditions of China's master artisans.", zh: "一家文化遗产纺织机构，传承中国大师级艺人的工艺传统。" })}
            </p>
          </div>
          {columns.map((col) => (
            <div key={t(col.heading)}>
              <p className="text-[9px] tracking-[0.35em] uppercase mb-5" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.3)" }}>
                {t(col.heading)}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={t(link.label)}>
                    <button
                      className="text-xs transition-colors duration-300 hover:text-accent text-left"
                      style={{ fontFamily: BODY, color: "rgba(245,240,232,0.45)" }}
                      onClick={() => navigate(link.href.replace("#", ""))}
                    >
                      {t(link.label)}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8 border-t border-[rgba(245,240,232,0.05)]">
          <p className="text-[9px] tracking-[0.18em]" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.18)" }}>
            © 2024 Muben Cultural Heritage Co., Ltd. · Yunnan, China · All works are unique and protected.
          </p>
          <div className="flex items-center gap-6">
            {[
              { en: "Privacy", zh: "隐私政策" },
              { en: "Authenticity Policy", zh: "真品政策" },
              { en: "Shipping", zh: "运输" },
            ].map((item) => (
              <a key={item.en} href="#" className="text-[9px] tracking-[0.12em] hover:text-accent/50 transition-colors" style={{ fontFamily: BODY, color: "rgba(245,240,232,0.18)" }}>
                {t(item)}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
