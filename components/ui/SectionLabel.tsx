type SectionLabelProps = {
  index: string;
  title: string;
  /** Optional right-aligned mono note, e.g. a timecode. */
  note?: string;
  className?: string;
};

/** Slate-style section label: "02 — Selected Work ───────── TC 00:01:24:12" */
export function SectionLabel({ index, title, note, className = "" }: SectionLabelProps) {
  return (
    <div className={`label flex items-center gap-4 text-mute ${className}`}>
      <span className="text-paper">{index}</span>
      <span aria-hidden="true">—</span>
      <span>{title}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-line" />
      {note ? <span className="hidden tabular-nums sm:inline">{note}</span> : null}
    </div>
  );
}
