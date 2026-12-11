import { useRef } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import type { GalleryModule } from "../../../gallery/types";
import WithHook from "../../../gallery/WithHook";
import WithState from "../../../gallery/WithState";
import type { PatternSectionId } from "../../sections";
import DocumentSections, { type DocumentSectionsRelated } from "./DocumentSections";

const LABELS = {
  title: "On this page",
  sections: "Sections",
  close: "Close sections",
  expand: (name: string) => `Expand ${name}`,
  collapse: (name: string) => `Collapse ${name}`,
};

const PARAGRAPH = "Words enough to scroll: a section of the document, a paragraph or two of what it says, then the next heading.";

/** The folder's pages: links that go nowhere in the gallery. */
const RELATED: DocumentSectionsRelated = {
  title: "Design notes",
  items: [
    { id: "principles", label: "Principles", link: { href: "#principles" } },
    { id: "why", label: "Why a design system", link: { href: "#why" }, current: true },
    { id: "tokens", label: "אסימוני עיצוב", link: { href: "#tokens" } },
  ],
};

/* No component of its own (the gallery's rule): the document's ref through `WithHook`, the drawer's state through `WithState`. */
const demo = (compact: boolean, related?: DocumentSectionsRelated) => {
  const id = `gallery-sections${compact ? "-compact" : ""}${related === undefined ? "" : "-related"}`;
  return (
    <WithHook hook={(initial: HTMLDivElement | null) => useRef<HTMLDivElement | null>(initial)} args={[null]}>
      {(ref) => (
        <WithState initial={{ open: !compact, count: 0 }}>
          {(state, setState) => (
            <Box>
              {state.count > 0 && (
                <Button size="small" aria-expanded={state.open} aria-controls={id} onClick={() => setState((s) => ({ ...s, open: !s.open }))}>
                  Sections ({state.count})
                </Button>
              )}
              <Box sx={{ display: "flex", alignItems: "flex-start", gap: 2 }}>
                <Box ref={ref} sx={{ flexGrow: 1, minWidth: 0, "& p": { mb: 2 } }}>
                  <Typography variant="h6" component="h2">Why a design system</Typography>
                  <Typography variant="body2">{PARAGRAPH}</Typography>
                  <Typography variant="subtitle1" component="h3">The problem</Typography>
                  <Typography variant="body2">{PARAGRAPH}</Typography>
                  <Typography variant="subtitle1" component="h3" dir="auto">מה עותק היה עושה</Typography>
                  <Typography variant="body2">{PARAGRAPH}</Typography>
                  <Typography variant="h6" component="h2">The strategy</Typography>
                  <Typography variant="body2">{PARAGRAPH}</Typography>
                  <Typography variant="h6" component="h2">What comes next</Typography>
                  <Typography variant="body2">{PARAGRAPH}</Typography>
                </Box>
                <DocumentSections
                  containerRef={ref}
                  documentKey={id}
                  open={state.open}
                  onOpenChange={(open) => setState((s) => ({ ...s, open }))}
                  onCountChange={(count) => setState((s) => (s.count === count ? s : { ...s, count }))}
                  compact={compact}
                  labels={LABELS}
                  related={related}
                  testId={id}
                />
              </Box>
            </Box>
          )}
        </WithState>
      )}
    </WithHook>
  );
};

const gallery: GalleryModule<PatternSectionId> = {
  section: "content",
  title: "DocumentSections",
  demos: [
    { name: "Beside the document (wide): h2 groups with their h3s, the one in view selected", render: () => demo(false) },
    { name: "Compact: a temporary drawer over the page, opened from a button", render: () => demo(true) },
    { name: "With related pages under the sections: the folder's other pages, this one marked", render: () => demo(false, RELATED) },
  ],
};

export default gallery;
