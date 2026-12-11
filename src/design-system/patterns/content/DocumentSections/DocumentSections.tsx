import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import Box from "@mui/material/Box";
import Collapse from "@mui/material/Collapse";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import type { PaperProps } from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";

import { linkProps, type LinkTarget } from "../../../components/link";
import { IconAction } from "../../../components/toolbars";
import { usePrefersReducedMotion } from "../../../theme/reducedMotion";
import { assignHeadingIds, buildDocumentSections, expandableSectionIds, parentSectionIdOf, type DocumentHeadingInput, type DocumentSection } from "./sectionTree";

const DRAWER_WIDTH = 288;
/** How tall the panel may grow beside the document — the window, less the header and the page's top. */
const PANEL_MAX_HEIGHT = "calc(100vh - 140px)";
/** One block of the panel — the sections, the related pages: a card of its own. */
const BLOCK = { flexShrink: 0, bgcolor: "background.paper", border: "1px solid", borderColor: "divider", borderRadius: 2 } as const;
/** A block's heading row. */
const BLOCK_HEAD = { display: "flex", alignItems: "center", gap: 1, px: 2, pt: 1.5, pb: 0.5, minHeight: 44 } as const;

/** The words the panel says — the screen's catalog's. */
export type DocumentSectionsLabels = {
  /** The panel's heading: "On this page". */
  title: string;
  /** The navigation's (and the drawer's) name: "Sections". */
  sections: string;
  /** The close button's name: "Close sections". */
  close: string;
  /** A group's chevron while it is folded: "Expand Why". */
  expand: (name: string) => string;
  /** A group's chevron while it is open: "Collapse Why". */
  collapse: (name: string) => string;
};

/**
 * **Pages beside this one** — a list of links under the sections: the other
 * pages of the document's folder, say. Its `title` is its heading and its
 * navigation's name; the one item marked `current` is this page.
 */
export type DocumentSectionsRelated = {
  /** The list's heading and its navigation's name: the folder's name. */
  title: string;
  items: readonly {
    /** Unique in the list: the row's test id is `<testId>-related-<id>`. */
    id: string;
    label: ReactNode;
    link: LinkTarget;
    /** This page: marked `aria-current="page"` and selected. */
    current?: boolean;
  }[];
};

export type DocumentSectionsProps = {
  /** The rendered document whose `h2`/`h3`s are the sections. */
  containerRef: RefObject<HTMLElement | null>;
  /** Which document it is (its path and language): a new one re-reads the headings and re-opens the groups. */
  documentKey: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** How many sections it found — the screen shows its toggle only when there are some. */
  onCountChange?: (count: number) => void;
  /** A narrow window: a temporary drawer over the page instead of a column beside the document. */
  compact: boolean;
  labels: DocumentSectionsLabels;
  /** Links under the sections (the folder's other pages); the panel shows for them even with no section. */
  related?: DocumentSectionsRelated;
  /** Unique on the page: the drawer's id (the screen's toggle's `aria-controls`) and the test ids' prefix. */
  testId: string;
};

/**
 * **A document's sections — "On this page" — in a drawer at the inline
 * end**, read from the rendered document's own headings:
 *
 * - Wide (`compact` false): a **persistent** drawer that takes its width in
 *   the document's row, sticky while the document scrolls; closing it gives
 *   the width back.
 * - `compact`: a **temporary** drawer over the page (the backdrop and
 *   Escape close it), closed once a section is picked.
 * - One collapsible group per `h2`, its `h3`s under it. A row scrolls its
 *   heading into view and moves the focus to it; the chevron beside a group
 *   is its own toggle.
 *
 * The headings are read from `containerRef`, and read again while the
 * document is still mounting (a `MutationObserver`); each gets a unique slug
 * id. The section in view is kept selected (`aria-current="location"`) as
 * the reader scrolls. With reduced motion, the scroll jumps and the groups
 * open without sliding. The drawer's id is `testId`.
 * - `related`: a second navigation under the sections — links to the pages
 *   beside this one, this one marked. With no section, it alone fills the
 *   panel, its title the panel's heading. Picking one closes a `compact`
 *   drawer.
 */
function DocumentSections({ containerRef, documentKey, open, onOpenChange, onCountChange, compact, labels, related, testId }: DocumentSectionsProps) {
  const { direction } = useTheme();
  const reducedMotion = usePrefersReducedMotion();
  const [sections, setSections] = useState<DocumentSection[]>([]);
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const headingsRef = useRef(new Map<string, HTMLElement>());
  const signatureRef = useRef("");
  // The latest callback, so a host passing a new function each render does not re-read the document.
  const countRef = useRef(onCountChange);
  useEffect(() => {
    countRef.current = onCountChange;
  });

  /* Read the headings out of the rendered document, and keep reading while
     it mounts. Giving a heading its id changes the DOM and fires the observer
     again; the signature makes that second pass a no-op. */
  useEffect(() => {
    const container = containerRef.current;
    if (container === null) return;
    signatureRef.current = "";
    setSections([]);
    setActiveId(undefined);
    countRef.current?.(0);
    const scan = () => {
      const elements = [...container.querySelectorAll<HTMLElement>("h2, h3")].filter((el) => (el.textContent ?? "").trim() !== "");
      const inputs: DocumentHeadingInput[] = elements.map((el) => ({
        level: el.tagName === "H3" ? 3 : 2,
        text: (el.textContent ?? "").trim(),
        id: el.id === "" ? undefined : el.id,
      }));
      const withIds = assignHeadingIds(inputs);
      const signature = `${documentKey}\n${withIds.map((h) => `${h.level}:${h.id}:${h.text}`).join("\n")}`;
      if (signature === signatureRef.current) return;
      signatureRef.current = signature;
      headingsRef.current = new Map(elements.map((el, i) => [withIds[i].id ?? "", el]));
      elements.forEach((el, i) => {
        el.id = withIds[i].id ?? "";
        el.style.scrollMarginTop = "24px";
        if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
      });
      const tree = buildDocumentSections(withIds);
      setSections(tree);
      setExpanded(new Set(expandableSectionIds(tree)));
      countRef.current?.(tree.reduce((n, s) => n + 1 + s.children.length, 0));
    };
    scan();
    const observer = new MutationObserver(scan);
    observer.observe(container, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [containerRef, documentKey]);

  /* Keep the section in view selected — and its group open. */
  useEffect(() => {
    if (sections.length === 0 || typeof IntersectionObserver === "undefined") return;
    const ordered = sections.flatMap((s) => [s, ...s.children]);
    const order = (entry: IntersectionObserverEntry) => ordered.findIndex((s) => s.id === (entry.target as HTMLElement).id);
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => order(a) - order(b))[0];
        if (hit === undefined) return;
        const id = (hit.target as HTMLElement).id;
        setActiveId(id);
        const parent = parentSectionIdOf(sections, id);
        if (parent !== undefined) setExpanded((prev) => (prev.has(parent) ? prev : new Set(prev).add(parent)));
      },
      // A heading counts as "in view" in the top 30% of the window.
      { rootMargin: "0px 0px -70% 0px" },
    );
    for (const section of ordered) {
      const el = headingsRef.current.get(section.id);
      if (el !== undefined) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sections]);

  const toggleGroup = (id: string) =>
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const goTo = (section: DocumentSection) => {
    const el = headingsRef.current.get(section.id);
    setActiveId(section.id);
    const parent = parentSectionIdOf(sections, section.id);
    if (parent !== undefined) setExpanded((prev) => new Set(prev).add(parent));
    if (el !== undefined) {
      el.scrollIntoView?.({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      el.focus({ preventScroll: true });
    }
    if (compact) onOpenChange(false);
  };

  const hasSections = sections.length > 0;
  const hasRelated = related !== undefined && related.items.length > 0;
  if (!hasSections && !hasRelated) return null;
  const headingId = `${testId}-heading`;
  const relatedHeadingId = `${testId}-related-heading`;
  const close = (
    <IconAction label={labels.close} onClick={() => onOpenChange(false)} edge="end" testId={`${testId}-close`}>
      <CloseRoundedIcon fontSize="small" />
    </IconAction>
  );

  /* Two blocks, each a card of its own with room between them: the sections, then the related pages. The close
     button sits on the first; the column scrolls as one, so a long folder under a long page still reaches its end. */
  const panel = (
    <Box
      data-testid={`${testId}-panel`}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minHeight: 0,
        maxHeight: compact ? "100%" : PANEL_MAX_HEIGHT,
        overflowY: "auto",
        p: compact ? 1.5 : 0,
      }}
    >
      {hasSections && (
        <Box data-testid={`${testId}-sections-block`} sx={BLOCK}>
          <Box sx={BLOCK_HEAD}>
            <Typography id={headingId} variant="subtitle2" component="h2" sx={{ fontWeight: 700, flexGrow: 1 }}>
              {labels.title}
            </Typography>
            {close}
          </Box>
          <Box component="nav" aria-label={labels.sections} sx={{ px: 1, pb: 1.5 }}>
            <List dense disablePadding>
              {sections.map((section) => (
                <SectionRow
                  key={section.id}
                  section={section}
                  activeId={activeId}
                  expanded={expanded}
                  reducedMotion={reducedMotion}
                  onToggle={toggleGroup}
                  onGo={goTo}
                  labels={labels}
                  testId={testId}
                />
              ))}
            </List>
          </Box>
        </Box>
      )}
      {hasRelated && (
        <Box component="nav" aria-labelledby={relatedHeadingId} data-testid={`${testId}-related`} sx={BLOCK}>
          <Box sx={BLOCK_HEAD}>
            <Typography id={relatedHeadingId} variant="subtitle2" component="h2" dir="auto" sx={{ fontWeight: 700, flexGrow: 1 }}>
              {related.title}
            </Typography>
            {/* With no section, this block is the panel's only one: it carries the close button. */}
            {!hasSections && close}
          </Box>
          <List dense disablePadding sx={{ px: 1, pb: 1.5 }}>
            {related.items.map((item) => (
              <ListItem key={item.id} disablePadding>
                <ListItemButton
                  {...linkProps(item.link)}
                  selected={item.current === true}
                  aria-current={item.current === true ? "page" : undefined}
                  onClick={() => {
                    if (compact) onOpenChange(false);
                  }}
                  data-testid={`${testId}-related-${item.id}`}
                  sx={{ borderRadius: 1, paddingInlineStart: 2, py: 0.5 }}
                >
                  <ListItemText
                    primary={item.label}
                    slotProps={{ primary: { variant: "body2", sx: { fontWeight: item.current === true ? 700 : 400 } } }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      )}
    </Box>
  );

  if (compact) {
    // Portalled out of the mirrored tree: it carries the page's direction itself.
    const paper = {
      id: testId,
      dir: direction,
      "aria-label": labels.sections,
      "data-testid": testId,
      sx: { width: DRAWER_WIDTH, maxWidth: "85vw", bgcolor: "background.default", backgroundImage: "none" },
    } as PaperProps;
    return (
      // `right` is the inline end: MUI's Drawer mirrors its anchor under a right-to-left theme.
      <Drawer anchor="right" variant="temporary" open={open} onClose={() => onOpenChange(false)} data-testid={`${testId}-root`} slotProps={{ paper }}>
        {panel}
      </Drawer>
    );
  }

  const paper = {
    id: testId,
    "aria-label": labels.sections,
    "data-testid": testId,
    sx: {
      width: DRAWER_WIDTH,
      position: "relative",
      height: "auto",
      maxHeight: PANEL_MAX_HEIGHT,
      overflowY: "visible",
      // No backing of its own: the blocks inside are the surface.
      border: 0,
      bgcolor: "transparent",
      backgroundImage: "none",
    },
  } as PaperProps;
  return (
    <Drawer
      anchor="right"
      variant="persistent"
      open={open}
      data-testid={`${testId}-root`}
      slotProps={{ paper }}
      sx={(theme) => ({
        // The drawer itself is sticky, not the panel inside it: it is a flex item of the document's row, so it
        // sticks to the top of the scrolling page while the document scrolls (the paper is only as tall as
        // the panel, so a sticky panel inside it could not stick).
        position: "sticky",
        top: 16,
        alignSelf: "flex-start",
        maxHeight: PANEL_MAX_HEIGHT,
        width: open ? DRAWER_WIDTH : 0,
        flexShrink: 0,
        overflow: "hidden",
        transition: theme.transitions.create("width", {
          easing: theme.transitions.easing.sharp,
          duration: open ? theme.transitions.duration.enteringScreen : theme.transitions.duration.leavingScreen,
        }),
        "& .MuiDrawer-paper": {
          position: "relative",
          width: DRAWER_WIDTH,
          height: "auto",
          maxHeight: PANEL_MAX_HEIGHT,
          border: 0,
          overflowY: "visible",
          boxSizing: "border-box",
        },
      })}
    >
      {panel}
    </Drawer>
  );
}

export default DocumentSections;

type SectionRowProps = {
  section: DocumentSection;
  activeId?: string;
  expanded: ReadonlySet<string>;
  reducedMotion: boolean;
  onToggle: (id: string) => void;
  onGo: (section: DocumentSection) => void;
  labels: DocumentSectionsLabels;
  testId: string;
};

function SectionRow({ section, activeId, expanded, reducedMotion, onToggle, onGo, labels, testId }: SectionRowProps) {
  const hasChildren = section.children.length > 0;
  const isOpen = expanded.has(section.id);
  const row = (item: DocumentSection, depth: number) => (
    <ListItemButton
      key={item.id}
      selected={activeId === item.id}
      aria-current={activeId === item.id ? "location" : undefined}
      onClick={() => onGo(item)}
      data-testid={`${testId}-section-${item.id}`}
      sx={{ borderRadius: 1, paddingInlineStart: 2 + depth * 2, py: 0.5 }}
    >
      <ListItemText
        primary={item.text}
        slotProps={{ primary: { variant: "body2", dir: "auto", sx: { fontWeight: activeId === item.id ? 700 : depth === 0 ? 600 : 400 } } }}
      />
    </ListItemButton>
  );

  if (!hasChildren) return <ListItem disablePadding>{row(section, 0)}</ListItem>;

  return (
    <ListItem disablePadding sx={{ display: "block" }}>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>{row(section, 0)}</Box>
        <IconAction
          label={isOpen ? labels.collapse(section.text) : labels.expand(section.text)}
          expanded={isOpen}
          onClick={() => onToggle(section.id)}
          tooltipPlacement="start"
          testId={`${testId}-toggle-${section.id}`}
        >
          {isOpen ? <ExpandLessRoundedIcon fontSize="small" /> : <ExpandMoreRoundedIcon fontSize="small" />}
        </IconAction>
      </Box>
      <Collapse in={isOpen} timeout={reducedMotion ? 0 : "auto"} unmountOnExit>
        <List dense disablePadding id={`${testId}-group-${section.id}`}>
          {section.children.map((child) => (
            <ListItem key={child.id} disablePadding>
              {row(child, 1)}
            </ListItem>
          ))}
        </List>
      </Collapse>
    </ListItem>
  );
}
