import { createElement } from "react";
import GitHubIcon from "@mui/icons-material/GitHub";
import GoogleIcon from "@mui/icons-material/Google";

import type { AuthProvider } from "./ProviderButtons";

/*
  The providers' demo records — imported by the auth blocks' galleries and
  tests only (`docs/design/blocks.md`).
*/

/** Two providers, in the order their buttons show. */
export const DEMO_PROVIDERS: readonly AuthProvider[] = [
  { id: "google", name: "Google", icon: createElement(GoogleIcon, { fontSize: "small" }) },
  { id: "github", name: "GitHub", icon: createElement(GitHubIcon, { fontSize: "small" }) },
];
