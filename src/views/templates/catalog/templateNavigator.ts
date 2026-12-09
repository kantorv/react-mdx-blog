import { folderContents, navTree, type NavTreeNode } from "../../main/navTree";

/** Where a page sits among its folder's templates: its neighbours and its place (1-based; 0 on a folder's own page). */
export type TemplateStep = {
  previous?: string;
  next?: string;
  /** 1-based among the folder's screens; 0 on the folder's own (lobby) page, before the first. */
  position: number;
  count: number;
};

/** One folder's direct screens, in the sidebar's order — the group the navigator steps through. */
const directScreens = (nodes: readonly NavTreeNode[]): string[] =>
  nodes.filter((node) => node.kind === "screen" && node.to !== undefined).map((node) => node.to!);

/** Every stepping group in the Templates folder: each sub-folder's screens, and the folder's own screens as one group. */
const groupsOf = (contents: readonly NavTreeNode[]): { screens: string[]; lobby?: string }[] => [
  ...contents
    .filter((node) => node.kind === "folder")
    .map((folder) => ({ screens: directScreens(folder.children ?? []), ...(folder.to !== undefined ? { lobby: folder.to } : {}) })),
  { screens: directScreens(contents), lobby: "/templates" },
];

const stepIn = (screens: string[], index: number): TemplateStep => ({
  ...(index > 0 ? { previous: screens[index - 1] } : {}),
  ...(index < screens.length - 1 ? { next: screens[index + 1] } : {}),
  position: index + 1,
  count: screens.length,
});

/**
 * **The previous and next template in the page's folder** — the sidebar's
 * order within that folder, never stepping into another folder. A page
 * nested under a template (a startup's pricing page, a listing, an
 * employee) steps from the template it belongs to; a folder's own page
 * (a lobby, the Templates index) sits before its first template, so only
 * Next is lit. `null` where the address is no template's page at all.
 */
export const templateStepOf = (pathname: string, tree: NavTreeNode[] = navTree()): TemplateStep | null => {
  const groups = groupsOf(folderContents("templates", tree));
  for (const group of groups) {
    const exact = group.screens.indexOf(pathname);
    if (exact >= 0) return stepIn(group.screens, exact);
    if (group.lobby !== undefined && group.lobby === pathname) return stepIn(group.screens, -1);
  }
  // Nested under a template: the sidebar screen sharing the most leading segments owns it —
  // a full segment match (a startup's inner page), or all but its last segment, whose last
  // segment is a record's id (a marketplace listing's page).
  const segmentsOf = (path: string) => path.split("/").filter(Boolean);
  const page = segmentsOf(pathname);
  const candidates = groups.flatMap((group) =>
    group.screens.flatMap((to, index) => {
      const segments = segmentsOf(to);
      let score = 0;
      while (score < segments.length && segments[score] === page[score]) score += 1;
      const owns = score === segments.length || (segments.length >= 3 && score === segments.length - 1);
      return owns && score >= 2 ? [{ screens: group.screens, index, score }] : [];
    }),
  );
  const best = candidates.reduce<(typeof candidates)[number] | null>((top, candidate) => (top === null || candidate.score > top.score ? candidate : top), null);
  return best === null ? null : stepIn(best.screens, best.index);
};
