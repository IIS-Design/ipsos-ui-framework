/** Supplier panel dimensions, including the 24px divider in the main-content reserve. */
export const PANEL_DEFAULT_WIDTH = 340;
export const PANEL_MIN_WIDTH = 280;
export const PANEL_MAIN_MIN_WIDTH = 384;
export const PANEL_DIVIDER_WIDTH = 24;
export function panelLimits(containerWidth: number) {
  const available = Number.isFinite(containerWidth)
    ? Math.max(0, containerWidth)
    : 0;
  return {
    min: PANEL_MIN_WIDTH,
    max: Math.max(
      PANEL_MIN_WIDTH,
      Math.floor(
        Math.min(
          available * 0.55,
          available - PANEL_MAIN_MIN_WIDTH - PANEL_DIVIDER_WIDTH,
        ),
      ),
    ),
    canResize:
      available >= PANEL_MIN_WIDTH + PANEL_MAIN_MIN_WIDTH + PANEL_DIVIDER_WIDTH,
  };
}
export function clampPanelWidth(width: number, containerWidth: number) {
  const { min, max } = panelLimits(containerWidth);
  return Math.round(
    Math.min(
      max,
      Math.max(min, Number.isFinite(width) ? width : PANEL_DEFAULT_WIDTH),
    ),
  );
}
