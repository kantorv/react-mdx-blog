import { lazy, Suspense, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";

import { IconAction } from "../../design-system/components/toolbars";

/** The dialog, its engine and the articles' text come with the first search, not with the shell. */
const SearchDialog = lazy(() => import("../blog/SearchDialog"));

const isMac = (): boolean => typeof navigator !== "undefined" && /mac|iphone|ipad/i.test(navigator.platform);

/**
 * **The header's search** — a button that opens the Blog's search over the
 * page (`views/blog/SearchDialog.tsx`), and its shortcut, Ctrl+K or ⌘K. An
 * icon alone under the breakpoint.
 */
export function SiteSearch({ compact }: { compact: boolean }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  // Mounted from the first opening on, so closing it can play out.
  const [wanted, setWanted] = useState(false);
  const show = () => {
    setWanted(true);
    setOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
      event.preventDefault();
      setWanted(true);
      setOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      {compact ? (
        <IconAction label={t("shell.search")} onClick={show} testId="layout-search">
          <SearchRoundedIcon fontSize="small" />
        </IconAction>
      ) : (
        <Button
          size="small"
          color="inherit"
          variant="outlined"
          startIcon={<SearchRoundedIcon fontSize="small" />}
          onClick={show}
          aria-haspopup="dialog"
          aria-keyshortcuts="Control+K Meta+K"
          data-testid="layout-search"
          sx={{ color: "text.secondary", borderColor: "divider", minWidth: 180, justifyContent: "flex-start", fontWeight: 400 }}
        >
          {t("shell.search")}
          <Box component="kbd" aria-hidden="true" dir="ltr" sx={{ marginInlineStart: "auto", font: "inherit", fontSize: "0.75rem", border: 1, borderColor: "divider", borderRadius: 0.5, px: 0.75 }}>
            {isMac() ? "⌘K" : "Ctrl K"}
          </Box>
        </Button>
      )}
      {wanted && (
        <Suspense fallback={null}>
          <SearchDialog open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
