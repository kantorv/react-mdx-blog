import { useEffect, useState } from "react";
import { searchTexts } from "virtual:blog-articles";

import type { AppLanguage } from "../../languages";
import type { SearchText } from "./articleSearch";

/** Each language's text once asked for; a load that failed is asked for again. */
const loading = new Map<AppLanguage, Promise<readonly SearchText[]>>();
const load = (language: AppLanguage): Promise<readonly SearchText[]> => {
  const started = loading.get(language);
  if (started !== undefined) return started;
  const texts = searchTexts[language]().then((module) => module.default);
  loading.set(language, texts);
  texts.catch(() => loading.delete(language));
  return texts;
};

/** The articles' text in `language`, fetched the first time it is `wanted`; `failed` where it could not be. */
export const useSearchTexts = (language: AppLanguage, wanted: boolean): { texts?: readonly SearchText[]; failed: boolean } => {
  const [state, setState] = useState<{ language: AppLanguage; texts?: readonly SearchText[] }>();
  useEffect(() => {
    if (!wanted) return;
    let live = true;
    load(language).then(
      (texts) => live && setState({ language, texts }),
      () => live && setState({ language }),
    );
    return () => {
      live = false;
    };
  }, [language, wanted]);
  const own = state?.language === language ? state : undefined;
  return { texts: own?.texts, failed: own !== undefined && own.texts === undefined };
};
