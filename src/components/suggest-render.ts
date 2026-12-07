/**
 * Shared render logic for suggestion items.
 *
 * Both the editor popup (`EditorSuggest`) and the language list modal
 * (`FuzzySuggestModal`) display the same candidates, so they share this
 * helper to keep the markup, badges and match highlights consistent.
 *
 * The fuzzy-search target is the full text of the candidate
 * (`markup title · lang>`), which is still searched by the ranking logic.
 * Here we only split the rendered text into two rows and highlight the
 * matched regions within each row.
 */
import { renderResults, SearchResult, setIcon, setTooltip } from "obsidian";
import { i18n } from "../locales";
import { renderSecondary } from "./tool";

const ALIAS_ICON = "lucide-tag";
const CUSTOM_ICON = "lucide-user-pen";

/**
 * Which badges may be rendered. The flags come from the plugin settings, so
 * each of them only enables the badge for the items that really are aliases or
 * custom languages.
 */
export interface SuggestionBadgeFlags {
  alias?: boolean;
  custom?: boolean;
}

/**
 * Render a suggestion item into `el`.
 *
 * @param el The element of the suggestion item (e.g. `suggestion-item-content`).
 * @param item The candidate language/markup.
 * @param match The fuzzy search result of the *full* candidate text.
 * @param badges Whether the alias/custom badges may be shown. The settings are
 * optional, so `undefined` is interpreted as "not allowed".
 */
export function renderSuggestionItem(
  el: HTMLElement,
  item: LanguageCode,
  match: SearchResult,
  badges: SuggestionBadgeFlags,
): void {
  const contentEl = getRenderContentEl(el);
  contentEl.empty();

  const container = contentEl.createDiv({
    cls: "code-blocks-commands-suggestion",
  });

  const body = container.createDiv({
    cls: "code-blocks-commands-suggestion-body",
  });

  const primary = body.createDiv({
    cls: "code-blocks-commands-suggestion-primary",
  });
  // The markup itself (the text that will be inserted into the note).
  renderPart(primary, item.markup, match, 0);

  // The optional `title` and `lang` part, rendered as a secondary line.
  const secondary = renderSecondary(item.title, item.lang);
  if (secondary) {
    const secondaryEl = body.createDiv({
      cls: "code-blocks-commands-suggestion-secondary",
    });
    renderPart(secondaryEl, secondary, match, item.markup.length + 1);
  }

  if (badges.alias && item.isAlias) {
    appendBadge(container, ALIAS_ICON, i18n.t("suggest.alias"));
  }
  if (badges.custom && item.isCustom) {
    appendBadge(container, CUSTOM_ICON, i18n.t("suggest.custom"));
  }
}

/**
 * Append a badge to the right of the suggestion content. The badge list is
 * only created when the first badge is rendered, so items without badges keep
 * the same DOM as before.
 */
function appendBadge(container: HTMLElement, icon: string, label: string): void {
  const badgeClass = "code-blocks-commands-suggestion-badges";
  const badgeList =
    container.querySelector<HTMLElement>(`.${badgeClass}`) ||
    container.createDiv({ cls: badgeClass });
  const badge = badgeList.createDiv({
    cls: "code-blocks-commands-suggestion-badge",
  });
  setIcon(badge, icon);
  setTooltip(badge, label, { delay: 0 });
}

/**
 * Return the element where the suggestion content is rendered. Usually it is
 * the inner `suggestion-item-content` element of the item, but some parts of
 * the core API hand us the item itself instead, so create the wrapper if
 * necessary.
 */
function getRenderContentEl(el: HTMLElement): HTMLElement {
  const contentClass = "suggestion-item-content";
  if (el.className.includes(contentClass)) {
    return el;
  }
  const existing = el.querySelector<HTMLElement>(`.${contentClass}`);
  if (existing) {
    return existing;
  }
  return el.createDiv({ cls: contentClass });
}

/**
 * Render a single section of the candidate text, highlighting only the parts
 * of `match` that fall inside it. `start` is the offset of that section (in
 * the full candidate text) so matches can be converted to the section's
 * coordinate space. Matches that cross the section boundary are clipped.
 */
function renderPart(
  el: HTMLElement,
  text: string,
  match: SearchResult,
  start: number,
): void {
  const end = start + text.length;
  renderResults(el, text, {
    score: match.score,
    matches: match.matches
      .filter(([from, to]) => from < end && to > start)
      .map(([from, to]) => [
        Math.max(from - start, 0),
        Math.min(to - start, text.length),
      ]),
  });
}
