import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import FolderRoundedIcon from "@mui/icons-material/FolderRounded";
import WidgetsOutlinedIcon from "@mui/icons-material/WidgetsOutlined";

import { StatusText } from "../design-system/components/feedback";
import { ListScreenHeader } from "../design-system/components/toolbars";
import { TreeView, type TreeNode } from "../design-system/patterns/trees";
import { IMAGE_COMPONENT, type EditorComponent } from "../views/blog/mdxEditorComponents";
import { formTagOf, GALLERY_FOLDERS, folderEntries, galleryComponents, gallerySnippetOf, importNote, SAMPLE_IMAGE, withFormTag } from "./componentGallery";
import { LIST_COLUMN, TEXTAREA_SX } from "./dialogLayout";
import { SnippetPreview } from "./mdxPreview";
import SettingsForm from "./SettingsForm";

const ID = "mdx-component-gallery";
/** Nothing written this session: the gallery reads only what is on disk. */
const NOTHING_ATTACHED: Readonly<Record<string, string>> = {};

/**
 * **One component, to try** — its code (editable, to copy), its settings as
 * a form over the code, and the component rendered as an article renders
 * it. The code is the one source: the form rewrites its tag, typing in it
 * re-reads the form and the preview.
 */
function EntryPane({ entry }: { entry: EditorComponent }) {
  const [code, setCode] = useState(() => gallerySnippetOf(entry));
  const [copied, setCopied] = useState<"copied" | "failed">();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied("copied");
    } catch {
      setCopied("failed");
    }
  };
  // The component's own tag in the code, for the form — past an image's import, a wrapping element's opening tag.
  const tag = formTagOf(code, entry.name);

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, minWidth: 0, minHeight: 0, overflowY: { md: "auto" }, paddingInlineEnd: { md: 1 } }} data-testid={`${ID}-entry`}>
      <Box>
        <Typography variant="h6" component="h2" sx={{ fontWeight: 600, overflowWrap: "anywhere" }}>
          <Box component="code" dir="ltr">{`<${entry.name}>`}</Box>
          {` — ${entry.label}`}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {entry.summary}
        </Typography>
      </Box>

      <Box sx={{ display: "grid", gap: 1 }}>
        <Typography component="label" htmlFor={`${ID}-code`} variant="subtitle2">
          The code
        </Typography>
        <Box
          component="textarea"
          id={`${ID}-code`}
          data-testid={`${ID}-code`}
          dir="ltr"
          spellCheck={false}
          value={code}
          onChange={(event: React.ChangeEvent<HTMLTextAreaElement>) => {
            setCode(event.target.value);
            setCopied(undefined);
          }}
          sx={{ ...TEXTAREA_SX, flex: "none", minHeight: 72, height: 160 }}
        />
        {entry.name === IMAGE_COMPONENT && (
          <Typography variant="caption" color="text.secondary" component="p" data-testid={`${ID}-note`}>
            {importNote(SAMPLE_IMAGE.file)}
          </Typography>
        )}
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 1.5 }}>
          <Button variant="contained" startIcon={<ContentCopyRoundedIcon />} onClick={() => void copy()} disabled={code.trim() === ""} data-testid={`${ID}-copy`}>
            Copy the code
          </Button>
          <Button onClick={() => setCode(gallerySnippetOf(entry))} disabled={code === gallerySnippetOf(entry)} data-testid={`${ID}-reset`}>
            Back to the example
          </Button>
          {copied !== undefined && (
            <StatusText tone={copied === "copied" ? "success" : "error"} testId={`${ID}-copied`}>
              {copied === "copied" ? "Copied — paste it into an article." : "Could not copy — select the text instead."}
            </StatusText>
          )}
        </Box>
      </Box>

      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(240px, 320px) minmax(0, 1fr)" },
          alignItems: "start",
        }}
      >
        <Box sx={{ display: "grid", gap: 1, minWidth: 0 }}>
          <Typography variant="subtitle2" component="h3">
            Settings
          </Typography>
          <SettingsForm
            code={tag?.code ?? code}
            onCode={(written) => setCode(tag === undefined ? written : withFormTag(code, tag, written))}
            testId={`${ID}-settings`}
          />
        </Box>
        <Box sx={{ display: "grid", gap: 1, minWidth: 0 }}>
          <Typography variant="subtitle2" component="h3" id={`${ID}-preview-label`}>
            Preview
          </Typography>
          <Box
            role="region"
            aria-labelledby={`${ID}-preview-label`}
            sx={{ minHeight: 240, minWidth: 0, overflowX: "auto", p: 2, border: 1, borderColor: "divider", borderRadius: 1, bgcolor: "background.default" }}
          >
            <SnippetPreview source={code} folder="" attached={NOTHING_ATTACHED} testId={`${ID}-preview`} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

/**
 * **The Components gallery** — every component an article can embed, to
 * try before it goes into one: a tree of them by what they are for
 * (`componentGallery.ts`), and the one picked opened on its example — its
 * settings as a form, its code to adjust and copy, and the component
 * rendered as an article renders it. It overlaps the editor's Components
 * dialog on purpose; unlike it, it edits no article and writes nothing.
 * Ported from the chess app's gallery, less its PGN and Library sources.
 */
function ComponentGallery() {
  const components = galleryComponents();
  const [active, setActive] = useState(components[0].name);
  const [open, setOpen] = useState<ReadonlySet<string>>(() => new Set(GALLERY_FOLDERS.map((folder) => folder.id)));
  const entry = components.find((candidate) => candidate.name === active) ?? components[0];
  const nodes: TreeNode[] = GALLERY_FOLDERS.map((folder) => {
    const entries = folderEntries(folder);
    return {
      id: folder.id,
      label: folder.title,
      icon: <FolderRoundedIcon fontSize="small" />,
      secondary: entries.length,
      children: entries.map((candidate) => ({
        id: candidate.name,
        label: candidate.label,
        icon: <WidgetsOutlinedIcon fontSize="small" />,
        caption: (
          <Box component="code" dir="ltr">
            {`<${candidate.name}>`}
          </Box>
        ),
      })),
    };
  });

  return (
    <Box data-testid={ID} sx={{ height: { md: "100%" }, minHeight: 0, display: "flex", flexDirection: "column", gap: 1.5 }}>
      <ListScreenHeader title="Components gallery" count={`${components.length} components`} testId={`${ID}-header`} />
      <Typography variant="body2" color="text.secondary">
        Every component an article can embed, on an example: set it up, read its code, see it as an article shows it — then copy the code into an
        article. Nothing here is saved.
      </Typography>
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(220px, 300px) minmax(0, 1fr)" },
          gridTemplateRows: { md: "minmax(0, 1fr)" },
          flex: { md: 1 },
          minHeight: 0,
        }}
      >
        <Box sx={LIST_COLUMN}>
          <TreeView
            nodes={nodes}
            open={open}
            onToggle={(id) =>
              setOpen((before) => {
                const next = new Set(before);
                if (next.has(id)) next.delete(id);
                else next.add(id);
                return next;
              })
            }
            activeId={entry.name}
            onSelect={(node) => {
              if (node.children === undefined) setActive(node.id);
            }}
            ariaLabel="Components"
            hint="Arrow keys to move, right and left to open and close a folder, Enter to pick a component"
            testId={`${ID}-tree`}
          />
        </Box>
        {/* A fresh pane for each component: its code and its form start again. */}
        <EntryPane key={entry.name} entry={entry} />
      </Box>
    </Box>
  );
}

export default ComponentGallery;
