"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  clampPanelWidth,
  panelLimits,
  PANEL_DEFAULT_WIDTH,
  PANEL_DIVIDER_WIDTH,
  PANEL_MAIN_MIN_WIDTH,
} from "@/lib/panel-sizing";
import styles from "./horizontal-panels.module.css";

type PanelContextValue = {
  expanded: boolean;
  toggle: () => void;
  panelId: string;
  label: string;
  split: boolean;
  side: "left" | "right";
};
const PanelContext = createContext<PanelContextValue | null>(null);
export type HorizontalPanelsProps = {
  children: ReactNode;
  panel: ReactNode;
  side: "left" | "right";
  label: string;
  breakpoint?: "lg" | "xl";
  resizable?: boolean;
  className?: string;
};

/** A supplier-style collapsible side panel. Drag resizing matches the right/xl configuration. */
export function HorizontalPanels({
  children,
  panel,
  side,
  label,
  breakpoint = "lg",
  resizable = false,
  className,
}: HorizontalPanelsProps) {
  const [expanded, setExpanded] = useState(true);
  const [desktop, setDesktop] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const [panelWidth, setPanelWidth] = useState(PANEL_DEFAULT_WIDTH);
  const [dragging, setDragging] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const dragStartWidth = useRef(PANEL_DEFAULT_WIDTH);
  const panelId = useId();
  const adjustable = resizable && side === "right" && breakpoint === "xl";
  const fixedWidth = side === "left" ? 320 : 340;
  const limits = panelLimits(containerWidth);
  const split =
    desktop &&
    (adjustable
      ? limits.canResize
      : containerWidth >= fixedWidth + 24 + PANEL_MAIN_MIN_WIDTH);
  const visibleWidth = clampPanelWidth(panelWidth, containerWidth);
  const hidden = split && !expanded;

  useEffect(() => {
    const media = window.matchMedia(
      `(min-width: ${breakpoint === "lg" ? 1024 : 1280}px)`,
    );
    const update = () => setDesktop(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [breakpoint]);
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setContainerWidth(root.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!split) setDragging(false);
  }, [split]);

  function focusMainTrigger() {
    const trigger = Array.from(
      rootRef.current?.querySelectorAll<HTMLButtonElement>(
        "button[data-panel-trigger]",
      ) ?? [],
    ).find(
      (button) =>
        button.getAttribute("aria-controls") === panelId &&
        !panelRef.current?.contains(button),
    );
    if (trigger) trigger.focus();
    else mainRef.current?.focus();
  }
  function collapse() {
    const active = document.activeElement;
    if (panelRef.current?.contains(active) || dividerRef.current === active)
      focusMainTrigger();
    setDragging(false);
    setExpanded(false);
  }
  function resize(width: number) {
    setPanelWidth(
      clampPanelWidth(
        width,
        rootRef.current?.getBoundingClientRect().width ?? containerWidth,
      ),
    );
  }
  const panelNode = (
    <div
      id={panelId}
      ref={panelRef}
      role="region"
      aria-label={`${label} panel`}
      aria-hidden={hidden || undefined}
      inert={hidden}
      className={styles.sidePanel}
    >
      {panel}
    </div>
  );
  return (
    <PanelContext.Provider
      value={{
        expanded,
        toggle: () => (expanded ? collapse() : setExpanded(true)),
        panelId,
        label,
        split,
        side,
      }}
    >
      <div
        ref={rootRef}
        data-layout={split ? "split" : "stacked"}
        data-side={side}
        data-resizable-panels={adjustable ? "" : undefined}
        data-resizable={adjustable || undefined}
        data-panel-state={expanded ? "expanded" : "collapsed"}
        data-dragging={dragging || undefined}
        style={
          {
            "--panel-width": `${adjustable ? visibleWidth : fixedWidth}px`,
          } as CSSProperties
        }
        className={cn(styles.panels, className)}
      >
        {side === "left" && panelNode}
        <div ref={mainRef} tabIndex={-1} className={styles.main}>
          {children}
        </div>
        {adjustable && (
          <div
            ref={dividerRef}
            role="separator"
            tabIndex={split && expanded ? 0 : -1}
            aria-label={`Resize ${label} panel`}
            aria-orientation="vertical"
            aria-controls={panelId}
            aria-valuemin={limits.min}
            aria-valuemax={limits.max}
            aria-valuenow={visibleWidth}
            aria-valuetext={`${visibleWidth} pixels`}
            className={styles.divider}
            onPointerDown={(event) => {
              if (event.button !== 0 || !split || !expanded) return;
              event.preventDefault();
              dragStartWidth.current = visibleWidth;
              event.currentTarget.focus();
              event.currentTarget.setPointerCapture(event.pointerId);
              setDragging(true);
            }}
            onPointerMove={(event) => {
              if (!event.currentTarget.hasPointerCapture(event.pointerId))
                return;
              const bounds = rootRef.current?.getBoundingClientRect();
              if (!bounds) return;
              if (event.clientX >= bounds.right - PANEL_DIVIDER_WIDTH) {
                event.currentTarget.releasePointerCapture(event.pointerId);
                setPanelWidth(dragStartWidth.current);
                collapse();
                return;
              }
              resize(bounds.right - event.clientX - PANEL_DIVIDER_WIDTH / 2);
            }}
            onPointerUp={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                event.currentTarget.releasePointerCapture(event.pointerId);
              setDragging(false);
            }}
            onLostPointerCapture={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onDoubleClick={() => resize(PANEL_DEFAULT_WIDTH)}
            onKeyDown={(event) => {
              const delta = event.shiftKey ? 40 : 16;
              if (event.key === "ArrowLeft") resize(visibleWidth + delta);
              else if (event.key === "ArrowRight") resize(visibleWidth - delta);
              else if (event.key === "Home") resize(limits.min);
              else if (event.key === "End") resize(limits.max);
              else if (event.key === "Enter") collapse();
              else return;
              event.preventDefault();
            }}
          />
        )}
        {side === "right" && panelNode}
      </div>
    </PanelContext.Provider>
  );
}
export function HorizontalPanelTrigger({ className }: { className?: string }) {
  const context = useContext(PanelContext);
  if (!context) return null;
  const Icon =
    context.side === "left"
      ? context.expanded
        ? PanelLeftClose
        : PanelLeftOpen
      : context.expanded
        ? PanelRightClose
        : PanelRightOpen;
  return (
    <Button
      data-panel-trigger=""
      aria-label={`${context.expanded ? "Collapse" : "Expand"} ${context.label} panel`}
      aria-expanded={context.expanded}
      aria-controls={context.panelId}
      onClick={context.toggle}
      size="sm"
      type="button"
      variant="ghost"
      className={cn(
        "size-8 shrink-0 px-0",
        !context.split && "hidden",
        className,
      )}
    >
      <Icon aria-hidden="true" className="size-4" />
    </Button>
  );
}
export function HorizontalPanelContent({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const context = useContext(PanelContext);
  return (
    <div
      className={cn(
        "min-w-0",
        context?.split && context.expanded && "border-l pl-6",
        className,
      )}
    >
      {children}
    </div>
  );
}
