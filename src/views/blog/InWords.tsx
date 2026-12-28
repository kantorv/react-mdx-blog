import type { AppLanguage } from "../../languages";
import { localizedTextOf, type LocalizedText } from "../../lib/localizedText";
import { InLanguage } from "../shared/InLanguage";

/** A data text (a title, a summary) in the reader's language — else in English, marked as English. */
export function InWords({ of, language }: { of: LocalizedText; language: AppLanguage }) {
  const shown = localizedTextOf(of, language);
  return <InLanguage language={shown.language}>{shown.text}</InLanguage>;
}
