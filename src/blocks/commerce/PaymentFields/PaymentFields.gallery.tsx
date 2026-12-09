import Box from "@mui/material/Box";

import type { BlockFamilyId } from "../../families";
import type { GalleryModule } from "../../../design-system/gallery/types";
import WithState from "../../../design-system/gallery/WithState";
import { EMPTY_CARD, type CardDetails, type PaymentMethod } from "../../../lib/checkout";
import { DEMO_BANK, DEMO_CARD } from "./fixtures";
import PaymentFields from "./PaymentFields";

const live = (method: PaymentMethod, card: CardDetails, showErrors = false) => (
  <WithState initial={{ method, card, remember: false }}>
    {(state, set) => (
      <Box sx={{ maxWidth: 560 }}>
        <PaymentFields
          method={state.method}
          onMethodChange={(next) => set((before) => ({ ...before, method: next }))}
          card={state.card}
          onCardChange={(next) => set((before) => ({ ...before, card: next }))}
          remember={state.remember}
          onRememberChange={(next) => set((before) => ({ ...before, remember: next }))}
          bankDetails={DEMO_BANK}
          showErrors={showErrors}
          testId="gallery-payment"
        />
      </Box>
    )}
  </WithState>
);

const gallery: GalleryModule<BlockFamilyId> = {
  section: "commerce",
  title: "PaymentFields",
  demos: [
    { name: "By card — type a number to see it grouped", render: () => live("card", EMPTY_CARD) },
    { name: "A card filled in", render: () => live("card", DEMO_CARD) },
    { name: "After a try to go on — the wrong fields marked", render: () => live("card", { ...EMPTY_CARD, number: "4242" }, true) },
    { name: "By bank transfer — the account to pay", render: () => live("bank", EMPTY_CARD) },
  ],
};

export default gallery;
