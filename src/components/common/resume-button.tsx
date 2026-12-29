import { RESUME_AVAILABLE, RESUME_PATH } from '@/lib/site';

/** Résumé download link. Renders nothing until a PDF is published (RESUME_AVAILABLE). */
export function ResumeButton({
  className,
  children,
  onNavigate,
}: {
  className?: string;
  children: React.ReactNode;
  onNavigate?: () => void;
}) {
  if (!RESUME_AVAILABLE) return null;
  return (
    <a href={RESUME_PATH} download className={className} onClick={onNavigate}>
      {children}
    </a>
  );
}
