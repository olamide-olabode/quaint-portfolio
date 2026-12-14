type FramePlaceholderProps = {
  index: string;
  caption?: string;
  className?: string;
  /** Show the big serif slate number. */
  showNumber?: boolean;
};

/**
 * A composed "empty frame" used when a project has no thumbnail
 * (or in the empty state). Viewfinder corners, rule-of-thirds and
 * a slate number — no stock imagery.
 */
export function FramePlaceholder({ index, caption, className = "", showNumber = true }: FramePlaceholderProps) {
  return (
    <div className={`frame-surface absolute inset-0 ${className}`} aria-hidden="true">
      <div className="absolute inset-y-0 left-1/3 w-px bg-line/50" />
      <div className="absolute inset-y-0 left-2/3 w-px bg-line/50" />
      <div className="absolute inset-x-0 top-1/3 h-px bg-line/50" />
      <div className="absolute inset-x-0 top-2/3 h-px bg-line/50" />
      <div className="viewfinder [--vf-color:rgb(237_234_228/0.35)]" />
      {showNumber && (
        <span className="serif-accent absolute bottom-[8%] left-[7%] text-[clamp(3rem,9vw,7rem)] leading-none text-paper/[0.13]">
          {index}
        </span>
      )}
      {caption && <span className="label absolute left-[7%] top-[9%] text-dim">{caption}</span>}
    </div>
  );
}
