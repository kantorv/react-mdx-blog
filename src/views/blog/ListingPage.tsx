import type { ReactElement, ReactNode } from "react";
import { Link as RouterLink } from "react-router";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import { Breadcrumbs } from "../../design-system/components/navigation";
import { asAppLanguage } from "../../i18n";
import { useOwnPageHeading, usePageTitle } from "../main/pageTitle";
import { blogPageMeta } from "./blogPageMeta";

type ListingPageProps = {
  /** Its path under `/blog/` — what titles the tab. */
  path: string;
  title: ReactElement | string;
  summary?: ReactNode;
  /** The page between the Blog and this one, in the trail. */
  above?: { path: string; title: ReactElement | string };
  /** Its introduction, under the summary. */
  intro?: ReactNode;
  /** Beside the title (`PageCover`). */
  cover?: ReactNode;
  /** Over what it lists. */
  heading: ReactNode;
  /** At the heading's end: the list or cards switch. */
  actions?: ReactNode;
  children: ReactNode;
  testId: string;
};

/** **A page that lists articles or their groups** — a series, a tag, all of each: the trail, the title beside the cover, what it is, then its list. */
export function ListingPage({ path, title, summary, above, intro, cover, heading, actions, children, testId }: ListingPageProps) {
  const { t, i18n } = useTranslation();
  usePageTitle(blogPageMeta(path, asAppLanguage(i18n.language)).title);
  useOwnPageHeading();
  const crumbs = [
    { id: "root", label: t("blog.title"), link: { component: RouterLink, to: "/blog" } },
    ...(above === undefined ? [] : [{ id: above.path, label: above.title, link: { component: RouterLink, to: `/blog/${above.path}` } }]),
  ];
  return (
    <Box data-testid={testId}>
      <Breadcrumbs ariaLabel={t("blog.breadcrumbs")} crumbs={crumbs} current={title} testId={`${testId}-crumbs`} />
      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: { xs: 2, sm: 3 }, mt: 1, mb: 3 }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 600 }}>
            {title}
          </Typography>
          {summary !== undefined && (
            <Typography color="text.secondary" sx={{ mt: 0.5, mb: intro === undefined ? 0 : 2 }}>
              {summary}
            </Typography>
          )}
          {intro}
        </Box>
        {cover}
      </Box>
      <Box component="section" aria-labelledby={`${testId}-heading`}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, mb: 1.5 }}>
          <Typography id={`${testId}-heading`} variant="overline" component="h2" color="text.secondary">
            {heading}
          </Typography>
          {actions}
        </Box>
        {children}
      </Box>
    </Box>
  );
}
