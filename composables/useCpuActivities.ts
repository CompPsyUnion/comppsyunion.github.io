import type { ComputedRef } from "vue";

export interface CpuActivityLink {
  label: string;
  href: string;
}

export interface CpuActivity {
  title: string;
  desc: string;
  links: CpuActivityLink[];
}

const ORG = "https://github.com/CompPsyUnion";
const PAGES = "https://comppsyunion.github.io";

/** Hackathon report on the UNNC site — one article, a language twin per locale. */
const HACKATHON_ARTICLE = {
  en: "https://www.nottingham.edu.cn/en/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=en-GB",
  "zh-CN":
    "https://www.nottingham.edu.cn/cn/science-engineering/news/article.aspx?id=a80aaa0e-0d11-4298-9275-d8256b2778cc&language=zh",
};

/**
 * The ten public activities of the home page. Labels come from the i18n keys
 * `cpu.activities.itemN.*`; link targets are public repositories / pages of
 * the organisation. The ICPC Training Camp (item 5) has no link: the only
 * related repository is private. Reactive to the active locale (the layer's
 * global-instance locale, see useActiveLocale) so a language switch
 * re-translates the labels and swaps the UNNC article to its language twin.
 */
export function useCpuActivities(): ComputedRef<CpuActivity[]> {
  const { t } = useI18n();
  const activeLocale = useActiveLocale();

  return computed(() => {
    const article =
      activeLocale.value === "zh-CN"
        ? HACKATHON_ARTICLE["zh-CN"]
        : HACKATHON_ARTICLE.en;
    const k = (n: number, field: string) =>
      t(`cpu.activities.item${n}.${field}`);
    return [
      {
        title: k(1, "title"),
        desc: k(1, "desc"),
        links: [{ label: k(1, "link"), href: `${ORG}/2627-weekly-session` }],
      },
      { title: k(2, "title"), desc: k(2, "desc"), links: [] },
      {
        title: k(3, "title"),
        desc: k(3, "desc"),
        links: [
          { label: k(3, "link"), href: `${ORG}/2627-lesson0-toolchains` },
        ],
      },
      {
        title: k(4, "title"),
        desc: k(4, "desc"),
        links: [{ label: k(4, "link"), href: article }],
      },
      { title: k(5, "title"), desc: k(5, "desc"), links: [] },
      {
        title: k(6, "title"),
        desc: k(6, "desc"),
        links: [{ label: k(6, "link"), href: `${ORG}/AngryCode_Problems` }],
      },
      {
        title: k(7, "title"),
        desc: k(7, "desc"),
        links: [
          { label: k(7, "link1"), href: `${ORG}/PictionarAI` },
          { label: k(7, "link2"), href: `${ORG}/Decrypting` },
          { label: k(7, "link3"), href: `${ORG}/Words2Site` },
        ],
      },
      {
        title: k(8, "title"),
        desc: k(8, "desc"),
        links: [{ label: k(8, "link"), href: `${PAGES}/1024-best-wishes/` }],
      },
      {
        title: k(9, "title"),
        desc: k(9, "desc"),
        links: [{ label: k(9, "link"), href: `${PAGES}/github-playground/` }],
      },
      {
        title: k(10, "title"),
        desc: k(10, "desc"),
        links: [{ label: k(10, "link"), href: `${ORG}/2627-wechat-blogs` }],
      },
    ];
  });
}
