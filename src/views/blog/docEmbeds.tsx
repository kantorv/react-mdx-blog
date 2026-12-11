import { Children, isValidElement, useId, useState, type ReactElement, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Theme } from "@mui/material/styles";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined";
import MoreHorizRoundedIcon from "@mui/icons-material/MoreHorizRounded";

import { PanelTabs, tabPanelProps } from "../../design-system/components/tabs";
import { monospaceOf } from "../../design-system/theme";
import { parseFileTree, type FileTreeEntry } from "./fileTree";

/**
 * **A documentation site's embeds** — beside `embeds.tsx`'s, by name with no
 * `import` (`MDX_EMBEDS` in `mdxComponents.tsx`): tabs, steps, a collapsible
 * block, a keyboard key and a file tree. Each holds Markdown (or, the tree,
 * a code fence) and draws it in the theme, in either direction.
 */

/** Markdown inside a box: no margin above its first block nor below its last. */
const FLUSH = { "& > *:first-of-type": { mt: 0 }, "& > :last-child": { mb: 0 } } as const;

export type TabProps = {
  /** The tab's name in the strip. */
  label: string;
  children?: ReactNode;
};

/**
 * **One tab of a `<Tabs>`** — `<Tab label="yarn">` and Markdown inside. Alone
 * (outside a `<Tabs>`) it is its label as a line, then its content.
 */
export function Tab({ label, children }: TabProps) {
  return (
    <Box sx={{ mb: 3 }} data-testid="article-tab">
      <Typography variant="subtitle2" component="p" sx={{ fontWeight: 700, mb: 1 }}>
        {label}
      </Typography>
      <Box sx={FLUSH}>{children}</Box>
    </Box>
  );
}

/**
 * **Content in tabs** — the same thing several ways (an install command per
 * package manager, an example per language): `<Tabs>` around `<Tab label="…">`s,
 * drawn with the design system's `PanelTabs`, the first one open. `label`
 * names the strip for a screen reader ("Package manager"); without it, "Tabs".
 * Anything inside that is not a `<Tab>` is left out.
 */
export function Tabs({ label, children }: { label?: string; children?: ReactNode }) {
  const { t } = useTranslation();
  const idPrefix = `article-tabs-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const tabs = Children.toArray(children).filter((child): child is ReactElement<TabProps> => isValidElement(child) && child.type === Tab);
  const [picked, setPicked] = useState("0");
  if (tabs.length === 0) return null;
  const current = Number(picked) < tabs.length ? picked : "0";
  return (
    <Box sx={{ mb: 3 }} data-testid="article-tabs">
      <PanelTabs
        tabs={tabs.map((tab, index) => ({ id: String(index), label: tab.props.label }))}
        value={current}
        onChange={setPicked}
        fullWidth={false}
        ariaLabel={label ?? t("blog.mdx.tabs")}
        idPrefix={idPrefix}
        testId="article-tabs-strip"
      />
      <Box {...tabPanelProps(idPrefix, current)} sx={{ pt: 2, ...FLUSH }}>
        {tabs[Number(current)].props.children}
      </Box>
    </Box>
  );
}

/**
 * **A procedure, step by step** — `<Steps>` around a Markdown numbered list:
 * each item a step, its number in a circle and a line down to the next. The
 * item's first line is its title (bold); paragraphs, code and lists under it,
 * indented, are its body.
 */
export function Steps({ children }: { children?: ReactNode }) {
  return (
    <Box
      data-testid="article-steps"
      sx={{
        mb: 3,
        "& > ol": { listStyle: "none", counterReset: "step", paddingInlineStart: 0, m: 0 },
        "& > ol > li": {
          counterIncrement: "step",
          position: "relative",
          paddingInlineStart: "44px",
          minHeight: 28,
          pb: 2.5,
          mb: 0,
          "& > p": { mt: 0, mb: 1.5 },
          "& > p:first-of-type": { fontWeight: 600, lineHeight: "28px" },
          "& > :last-child": { mb: 0 },
        },
        "& > ol > li::before": {
          content: "counter(step)",
          position: "absolute",
          insetInlineStart: 0,
          top: 0,
          width: 28,
          height: 28,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          bgcolor: "primary.main",
          color: "primary.contrastText",
          typography: "body2",
          fontWeight: 700,
        },
        "& > ol > li::after": {
          content: '""',
          position: "absolute",
          insetInlineStart: 13,
          top: 34,
          bottom: 6,
          width: 2,
          borderRadius: 1,
          bgcolor: "divider",
        },
        "& > ol > li:last-of-type": { pb: 0 },
        "& > ol > li:last-of-type::after": { display: "none" },
      }}
    >
      {children}
    </Box>
  );
}

/**
 * **A block that opens on demand** — an answer, a long log, the detail most
 * readers skip: `<Details summary="…">Markdown</Details>`, closed unless
 * `open`. The browser's own `details`/`summary`, so it works before any
 * script and with the keyboard; the chevron turns when it opens.
 */
export function Details({ summary, open = false, children }: { summary: string; open?: boolean; children?: ReactNode }) {
  return (
    <Box
      component="details"
      open={open}
      data-testid="article-details"
      sx={(theme: Theme) => ({
        mb: 3,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1,
        bgcolor: "background.paper",
        "& > summary": {
          cursor: "pointer",
          listStyle: "none",
          display: "flex",
          alignItems: "center",
          gap: 1,
          px: 2,
          py: 1.25,
          fontWeight: 600,
          borderRadius: 1,
          "&::-webkit-details-marker": { display: "none" },
          "&:focus-visible": { ...theme.mixins.focusRing },
        },
        "& .details-chevron": { color: "text.secondary", transition: theme.transitions.create("transform") },
        "&[open] .details-chevron": { transform: "rotate(180deg)" },
        "& > .details-body": { px: 2, pb: 2, ...FLUSH },
      })}
    >
      <summary data-testid="article-details-summary">
        <ExpandMoreRoundedIcon className="details-chevron" fontSize="small" aria-hidden />
        <span>{summary}</span>
      </summary>
      <div className="details-body">{children}</div>
    </Box>
  );
}

/** **A key on the keyboard**, in the text: `<Kbd>Ctrl</Kbd>+<Kbd>K</Kbd>`. Read left to right in either language. */
export function Kbd({ children }: { children?: ReactNode }) {
  return (
    <Box
      component="kbd"
      dir="ltr"
      sx={(theme: Theme) => ({
        fontFamily: monospaceOf(theme),
        fontSize: "0.85em",
        display: "inline-block",
        lineHeight: 1.4,
        paddingInline: 0.75,
        border: "1px solid",
        borderColor: "divider",
        borderBottomWidth: 2,
        borderRadius: 1,
        bgcolor: "background.paper",
        color: "text.primary",
        whiteSpace: "nowrap",
      })}
    >
      {children}
    </Box>
  );
}

/** The text of a code fence among `children` — the `pre` around a `code` around a string — or `undefined`. */
const fencedTextOf = (children: ReactNode): string | undefined => {
  for (const child of Children.toArray(children)) {
    if (!isValidElement<{ children?: ReactNode }>(child)) continue;
    const inner = Children.toArray(child.props.children).find((node) => isValidElement<{ children?: ReactNode }>(node));
    if (inner !== undefined && isValidElement<{ children?: ReactNode }>(inner)) {
      const text = Children.toArray(inner.props.children).filter((node) => typeof node === "string").join("");
      if (text !== "") return text;
    }
  }
  return undefined;
};

function FileTreeList({ entries, nested }: { entries: readonly FileTreeEntry[]; nested: boolean }) {
  return (
    <Box component="ul" sx={{ listStyle: "none", m: 0, paddingInlineStart: nested ? 2.5 : 0 }}>
      {entries.map((entry, index) => (
        <li key={`${entry.name}-${index}`}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, py: 0.25, minWidth: 0 }}>
            {entry.more ? (
              <MoreHorizRoundedIcon fontSize="small" aria-hidden sx={{ color: "text.secondary" }} />
            ) : entry.folder ? (
              <FolderOutlinedIcon fontSize="small" aria-hidden sx={{ color: "primary.main" }} />
            ) : (
              <DescriptionOutlinedIcon fontSize="small" aria-hidden sx={{ color: "text.secondary" }} />
            )}
            <Box component="span" sx={{ fontWeight: entry.folder ? 600 : 400, color: entry.more ? "text.secondary" : "text.primary" }}>
              {entry.name}
            </Box>
            {entry.note !== undefined && (
              <Box component="span" sx={{ color: "text.secondary", fontFamily: "inherit", overflowWrap: "anywhere" }}>
                {entry.note}
              </Box>
            )}
          </Box>
          {entry.children.length > 0 && <FileTreeList entries={entry.children} nested />}
        </li>
      ))}
    </Box>
  );
}

/**
 * **A tree of files and folders** — `<FileTree>` around a code fence of
 * indented names (`fileTree.ts`: a folder ends in `/` or has lines under it,
 * a note follows a name past a space, `...` is "and more"). Drawn as nested
 * lists with a folder or a file icon, left to right in either language.
 */
export function FileTree({ children }: { children?: ReactNode }) {
  const entries = parseFileTree(fencedTextOf(children) ?? "");
  if (entries.length === 0) return null;
  return (
    <Box
      dir="ltr"
      data-testid="article-file-tree"
      sx={(theme: Theme) => ({
        mb: 3,
        px: 2,
        py: 1.5,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1,
        bgcolor: "background.paper",
        fontFamily: monospaceOf(theme),
        fontSize: "0.875rem",
        overflowX: "auto",
      })}
    >
      <FileTreeList entries={entries} nested={false} />
    </Box>
  );
}
