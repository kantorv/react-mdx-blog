import Typography from "@mui/material/Typography";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { EMPTY_EMPLOYEE_DRAFT, type EmployeeDraft } from "../../../lib/employees";
import EmployeeForm from "./EmployeeForm";
import { DEMO_DRAFT } from "./fixtures";

const live = (initial: EmployeeDraft, submitLabel: string, busy = false) => (
  <WithState initial={{ draft: initial, saved: null as string | null }}>
    {(state, set) => (
      <>
        <EmployeeForm
          value={state.draft}
          onChange={(draft) => set((before) => ({ ...before, draft }))}
          onSubmit={(fields) => set((before) => ({ ...before, saved: `${fields.name}, ${fields.age}, ${fields.role}` }))}
          submitLabel={submitLabel}
          onCancel={() => set((before) => ({ ...before, draft: initial }))}
          busy={busy}
          testId="gallery-employee-form"
        />
        {state.saved !== null && (
          <Typography variant="caption" color="text.secondary">
            Saved: {state.saved}
          </Typography>
        )}
      </>
    )}
  </WithState>
);

const gallery: GalleryModule<BlockFamilyId> = {
  section: "people",
  title: "EmployeeForm",
  demos: [
    { name: "Adding one — press Add empty to see the checks", render: () => live(EMPTY_EMPLOYEE_DRAFT, "Add") },
    { name: "Changing one — a Hebrew name", render: () => live(DEMO_DRAFT, "Save") },
    { name: "Saving — busy", render: () => live(DEMO_DRAFT, "Save", true) },
  ],
};

export default gallery;
