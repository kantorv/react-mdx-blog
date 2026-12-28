import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";

import type { AppLanguage } from "../../languages";
import { localizedText, type LocalizedText } from "../../lib/localizedText";
import { blogImageUrl } from "./blogRouteMeta";

type PageCoverProps = {
  /** The page's own `image` and its words; without one, nothing is drawn. */
  of: { image?: LocalizedText; imageAlt?: LocalizedText };
  language: AppLanguage;
  testId: string;
  sx?: SxProps<Theme>;
};

/** A page's own cover, at the top of the page itself: an article's over its text, a series' beside its title. */
export function PageCover({ of, language, testId, sx }: PageCoverProps) {
  const src = of.image === undefined ? undefined : blogImageUrl(localizedText(of.image, language));
  if (src === undefined) return null;
  return (
    <Box
      component="img"
      src={src}
      alt={of.imageAlt === undefined ? "" : localizedText(of.imageAlt, language)}
      data-testid={testId}
      sx={[{ display: "block", width: "100%", aspectRatio: "1.91 / 1", objectFit: "cover", border: 1, borderColor: "divider", borderRadius: 1 }, ...(Array.isArray(sx) ? sx : [sx])]}
    />
  );
}
