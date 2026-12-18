import { cleanExtraSpaces, normalizeLineEndings } from "../../text/text-core";

export type RemoveSpacesOptions = { preserveLineBreaks: boolean; preserveTabs?: boolean; trimLineEdges?: boolean };

export function removeExtraSpaces(input: string, options: RemoveSpacesOptions) {
  const original = normalizeLineEndings(input);
  let text = original.replace(/[\u200B\uFEFF]/g, "");
  const removedZeroWidth = original.length - text.length;
  if (!options.preserveLineBreaks) text = text.replace(/\n/g, " ");
  const replacedTabs = options.preserveTabs ? 0 : (text.match(/\t/g) ?? []).length;
  if (!options.preserveTabs) text = text.replace(/\t/g, " ");
  const collapsedRuns = (text.match(/[ \u00a0]{2,}/g) ?? []).length;
  const { output } = cleanExtraSpaces(text, options);
  return { output, stats: { collapsedRuns, removedZeroWidth, replacedTabs, preserveLineBreaks: options.preserveLineBreaks } };
}
