/**
 * **The shell's options** — the parts of the shell an app built from this
 * boilerplate switches on or off, in one place.
 *
 * - `footer`: the strip under the sidebar and the screen (`Footer.tsx`, the
 *   app's version at its end). Off here: most apps need no footer, and
 *   without it the sidebar and the screen reach the window's foot. Set it to
 *   `true` to show it; the shell then also publishes its height
 *   (`SHELL_FOOTER_HEIGHT_VAR`), so a `FloatingAction` floats above it.
 *
 * - `repositoryUrl`: the site's source repository — a GitHub icon at the
 *   header's end links to it, in a new tab. A site started from the template
 *   puts its own here (`CLAUDE.md`, "Starting a project's docs site");
 *   `undefined` hides the link.
 *
 * Read at render (`Layout.tsx`), so a test may flip a value and restore it.
 */
export type ShellOptions = {
    footer: boolean;
    repositoryUrl: string | undefined;
};

export const SHELL_OPTIONS: ShellOptions = {
    footer: false,
    repositoryUrl: 'https://github.com/kantorv/react-mdx-blog',
};
