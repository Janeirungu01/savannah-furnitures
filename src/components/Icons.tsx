
type IconProps = { stroke?: string; className?: string };

const wrap = (children: React.ReactNode, stroke = "#F7F1E6") => (
  <svg viewBox="0 0 100 100" fill="none" stroke={stroke} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const IconSofa = ({ stroke }: IconProps) =>
  wrap(
    <>
      <path d="M12 55 v18 a6 6 0 0 0 6 6 h64 a6 6 0 0 0 6-6 v-18" />
      <path d="M10 55 a8 8 0 0 1 8-10 h64 a8 8 0 0 1 8 10 v6 h-80z" />
      <path d="M22 45 v-14 a6 6 0 0 1 6-6 h44 a6 6 0 0 1 6 6 v14" />
      <path d="M18 61 v10 M82 61 v10" />
    </>,
    stroke
  );

export const IconBed = ({ stroke }: IconProps) =>
  wrap(
    <>
      <path d="M10 82 v-30 a6 6 0 0 1 6-6 h68 a6 6 0 0 1 6 6 v30" />
      <path d="M10 68 h80" />
      <path d="M20 46 v-16 a4 4 0 0 1 4-4 h52 a4 4 0 0 1 4 4 v16" />
      <path d="M28 68 v-10 h20 v10 M52 68 v-10 h20 v10" />
    </>,
    stroke
  );

export const IconDining = ({ stroke }: IconProps) =>
  wrap(
    <>
      <ellipse cx="50" cy="38" rx="34" ry="9" />
      <path d="M50 47 v20 M28 40 l-10 40 M72 40 l10 40" />
    </>,
    stroke
  );

export const IconOffice = ({ stroke }: IconProps) =>
  wrap(
    <>
      <path d="M32 20 h36 l6 30 h-48z" />
      <path d="M38 50 v26 M62 50 v26 M30 82 h40" />
      <path d="M50 20 v-8" />
    </>,
    stroke
  );

export const IconStorage = ({ stroke = "#F7F1E6" }: IconProps) =>
  wrap(
    <>
      <rect x="18" y="14" width="64" height="72" rx="3" />
      <path d="M50 14 v72" />
      <circle cx="42" cy="50" r="2.4" fill={stroke} />
      <circle cx="58" cy="50" r="2.4" fill={stroke} />
    </>,
    stroke
  );

export const IconCart = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h7.2a2 2 0 0 0 2-1.6L20 7H6" />
    <circle cx="9" cy="20" r="1.4" />
    <circle cx="17" cy="20" r="1.4" />
  </svg>
);

export const IconClose = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M4 4l16 16M20 4L4 20" />
  </svg>
);

export const IconEdit = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 20l4-1 11-11-3-3L5 16z" />
  </svg>
);

export const IconTrash = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13" />
  </svg>
);

export const IconMenu = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const IconPlus = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
    <path d="M12 4v16M4 12h16" />
  </svg>
);

export const categoryIcons: Record<string, (p: IconProps) => JSX.Element> = {
  sofas: IconSofa,
  beds: IconBed,
  dining: IconDining,
  office: IconOffice,
  storage: IconStorage,
};
