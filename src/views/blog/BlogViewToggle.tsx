import { useTranslation } from "react-i18next";
import GridViewRoundedIcon from "@mui/icons-material/GridViewRounded";
import ViewListRoundedIcon from "@mui/icons-material/ViewListRounded";

import { ViewToggle } from "../../design-system/components/toolbars";
import type { BlogView } from "./blogView";

/** List or cards, beside the title of a page that lists articles or series (`useBlogView`). */
export function BlogViewToggle({ value, onChange }: { value: BlogView; onChange: (next: BlogView) => void }) {
  const { t } = useTranslation();
  return (
    <ViewToggle<BlogView>
      value={value}
      onChange={onChange}
      ariaLabel={t("blog.view.label")}
      options={[
        { value: "list", label: t("blog.view.list"), icon: <ViewListRoundedIcon fontSize="small" /> },
        { value: "cards", label: t("blog.view.cards"), icon: <GridViewRoundedIcon fontSize="small" /> },
      ]}
      testId="blog-view"
    />
  );
}
