import type { ComputedRef } from "vue";

export type CpuSocialId = "github" | "wechat" | "discord" | "blog" | "email";

export interface CpuSocial {
  id: CpuSocialId;
  label: string;
  /** `href` is absent for the WeChat account — it has no public URL. */
  href?: string;
  /** Short handle shown after the label (GitHub). */
  handle?: string;
}

/** Public contact points of the association (org profile README). */
export const CPU_ORG_URL = "https://github.com/CompPsyUnion";
export const CPU_BLOG_URL = "https://comppsyunion.github.io/.github/";
export const CPU_DISCORD_URL = "https://discord.gg/5MtNmFRuVa";
export const CPU_EMAIL = "computerpsychounion@nottingham.edu.cn";

/**
 * Social / contact rows (hero hints, footer, JOIN block). Labels are i18n
 * keys `cpu.social.*`; `variant` colours are the component's job.
 */
export function useCpuSocials(): ComputedRef<CpuSocial[]> {
  const { t } = useI18n();

  return computed(() => [
    {
      id: "github",
      label: t("cpu.social.github"),
      handle: t("cpu.social.githubHandle"),
      href: CPU_ORG_URL,
    },
    { id: "wechat", label: t("cpu.social.wechat") },
    { id: "discord", label: t("cpu.social.discord"), href: CPU_DISCORD_URL },
    { id: "blog", label: t("cpu.social.blog"), href: CPU_BLOG_URL },
    { id: "email", label: t("cpu.social.email"), href: `mailto:${CPU_EMAIL}` },
  ]);
}
