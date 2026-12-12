import type { ChoiceIconId } from '../data/gameData';

interface ChoiceIllustrationProps {
  icon: ChoiceIconId;
  className?: string;
}

export function ChoiceIllustration({ icon, className = 'w-12 h-12' }: ChoiceIllustrationProps) {
  switch (icon) {
    case 'lamp':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M20 12H44L50 32H14L20 12Z" fill="#FCD34D" stroke="#B45309" strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 32V54" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <path d="M22 54H42" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <path d="M38 32V38" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="38" cy="40" r="2.5" fill="#D97706" />
        </svg>
      );

    case 'cable':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M6 42C14 42 18 36 25 36" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M39 36C46 36 50 42 58 42" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
          <path d="M25 34L39 38" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" />
          <path d="M25 38L39 34" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          <path d="M32 14L28 24H34L30 31" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="20" r="2.2" fill="#F59E0B" />
          <circle cx="40" cy="21" r="2.2" fill="#EF4444" />
        </svg>
      );

    case 'sofa':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="18" width="40" height="22" rx="7" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="6" y="30" width="10" height="18" rx="4" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="48" y="30" width="10" height="18" rx="4" fill="#3B82F6" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="14" y="36" width="36" height="12" rx="4" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="3" />
          <path d="M14 48V54M50 48V54" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'candle':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 8C37 15 39 20 39 24C39 28 36 31 32 31C28 31 25 28 25 24C25 20 27 15 32 8Z" fill="#FB923C" stroke="#C2410C" strokeWidth="2.5" />
          <path d="M32 16C34.5 20 35 22.5 35 24.5C35 26.5 33.7 28 32 28C30.3 28 29 26.5 29 24.5C29 22.5 29.5 20 32 16Z" fill="#FEF08A" />
          <rect x="21" y="33" width="22" height="23" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <path d="M21 40C26 42 30 39 35 41C38 42 41 41 43 39" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'plant':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M21 38H43L40 55H24L21 38Z" fill="#EA580C" stroke="#9A3412" strokeWidth="3" strokeLinejoin="round" />
          <path d="M32 38V20" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 30C22 30 17 24 17 17C24 17 30 21 32 30Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.5" />
          <path d="M32 26C42 26 47 20 47 13C40 13 34 17 32 26Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" />
        </svg>
      );

    case 'tv':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="14" width="48" height="32" rx="5" fill="#334155" stroke="#0F172A" strokeWidth="3" />
          <rect x="13" y="19" width="38" height="22" rx="2" fill="#BAE6FD" />
          <path d="M13 36L24 28L33 34L41 27L51 36V41H13V36Z" fill="#4ADE80" />
          <path d="M24 52H40M32 46V52" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'fridge':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="17" y="8" width="30" height="48" rx="6" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
          <path d="M17 28H47" stroke="#0284C7" strokeWidth="3" />
          <path d="M24 17V22M24 35V43" stroke="#0369A1" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'knife':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 46L24 32L32 40L18 54C16 56 12 56 10 54C8 52 8 48 10 46Z" fill="#334155" stroke="#0F172A" strokeWidth="2.8" />
          <path d="M24 32L48 10C53 15 54 24 44 34L32 40L24 32Z" fill="#E2E8F0" stroke="#475569" strokeWidth="2.8" strokeLinejoin="round" />
          <circle cx="16" cy="48" r="2" fill="#CBD5E1" />
        </svg>
      );

    case 'apple':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 22C24 17 14 23 14 35C14 47 22 55 32 53C42 55 50 47 50 35C50 23 40 17 32 22Z" fill="#F87171" stroke="#B91C1C" strokeWidth="3" />
          <path d="M32 22C32 16 34 12 37 10" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
          <path d="M33 15C38 11 44 12 45 17C40 19 35 18 33 15Z" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
        </svg>
      );

    case 'window':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="10" width="44" height="44" rx="4" fill="#BAE6FD" stroke="#B45309" strokeWidth="3.5" />
          <path d="M32 10V54M10 32H54" stroke="#B45309" strokeWidth="3.5" />
          <circle cx="22" cy="21" r="4" fill="#FDE047" />
        </svg>
      );

    case 'stove':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="16" y="20" width="30" height="20" rx="4" fill="#CBD5E1" stroke="#334155" strokeWidth="3" />
          <path d="M46 25H57" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M24 14C24 11 26 10 26 8M32 14C32 11 34 10 34 8M40 14C40 11 42 10 42 8" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 48C22 44 25 41 27 45C29 41 32 40 34 45C36 41 40 43 40 48H22Z" fill="#F97316" stroke="#C2410C" strokeWidth="2" />
          <path d="M12 52H52" stroke="#334155" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'water':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M12 44C12 37 22 35 32 35C44 35 54 38 54 44C54 50 44 53 31 53C19 53 12 49 12 44Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" />
          <path d="M23 14C25 18 27 21 27 23.5C27 26 25.2 28 23 28C20.8 28 19 26 19 23.5C19 21 21 18 23 14Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
          <path d="M41 18C43 21 44.5 23.5 44.5 25.5C44.5 27.5 43 29 41 29C39 29 37.5 27.5 37.5 25.5C37.5 23.5 39 21 41 18Z" fill="#7DD3FC" stroke="#0284C7" strokeWidth="2.5" />
        </svg>
      );

    case 'towel':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M14 14H50" stroke="#64748B" strokeWidth="4" strokeLinecap="round" />
          <rect x="18" y="14" width="28" height="38" rx="4" fill="#F8FAFC" stroke="#475569" strokeWidth="3" />
          <path d="M18 42H46" stroke="#38BDF8" strokeWidth="4" />
        </svg>
      );

    case 'mirror':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="22" fill="#E0F2FE" stroke="#64748B" strokeWidth="4" />
          <path d="M22 22L29 15M20 34L36 18" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'sink':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M32 14C32 10 38 10 38 16V24" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M12 26H52V33C52 42 43 48 32 48C21 48 12 42 12 33V26Z" fill="#F8FAFC" stroke="#475569" strokeWidth="3" />
          <path d="M27 48V56H37V48" stroke="#475569" strokeWidth="3" />
        </svg>
      );

    case 'detergent':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="24" y="10" width="12" height="8" rx="2" fill="#FACC15" stroke="#A16207" strokeWidth="2.5" />
          <path d="M20 18H40L48 28V52C48 54.2 46.2 56 44 56H20C17.8 56 16 54.2 16 52V24C16 20.7 18.2 18 20 18Z" fill="#A855F7" stroke="#6B21A8" strokeWidth="3" />
          <rect x="22" y="30" width="16" height="16" rx="3" fill="#FEF08A" />
          <path d="M30 34V40M30 43V43.5" stroke="#B91C1C" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'toys':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="10" y="32" width="20" height="20" rx="4" fill="#F87171" stroke="#B91C1C" strokeWidth="3" />
          <rect x="30" y="20" width="20" height="20" rx="4" fill="#FBBF24" stroke="#B45309" strokeWidth="3" />
          <circle cx="44" cy="46" r="9" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
        </svg>
      );

    case 'teddy':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <circle cx="20" cy="18" r="7" fill="#D97706" stroke="#78350F" strokeWidth="2.8" />
          <circle cx="44" cy="18" r="7" fill="#D97706" stroke="#78350F" strokeWidth="2.8" />
          <circle cx="32" cy="28" r="14" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
          <ellipse cx="32" cy="33" rx="6" ry="4.5" fill="#FEF3C7" />
          <circle cx="27" cy="25" r="2" fill="#1E293B" />
          <circle cx="37" cy="25" r="2" fill="#1E293B" />
          <circle cx="32" cy="31.5" r="2" fill="#78350F" />
          <path d="M18 52C18 44 24 40 32 40C40 40 46 44 46 52" fill="#F59E0B" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'bookshelf':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <rect x="12" y="10" width="40" height="44" rx="4" fill="#FDE68A" stroke="#92400E" strokeWidth="3" />
          <path d="M12 32H52" stroke="#92400E" strokeWidth="3" />
          <rect x="17" y="16" width="7" height="16" rx="1.5" fill="#EF4444" />
          <rect x="26" y="18" width="7" height="14" rx="1.5" fill="#3B82F6" />
          <rect x="35" y="15" width="7" height="17" rx="1.5" fill="#22C55E" />
          <rect x="19" y="36" width="8" height="14" rx="1.5" fill="#A855F7" />
          <rect x="30" y="38" width="8" height="12" rx="1.5" fill="#F97316" />
        </svg>
      );

    case 'bed':
      return (
        <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
          <path d="M10 20V52M54 32V52" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <rect x="10" y="34" width="44" height="12" rx="3" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="3" />
          <rect x="15" y="25" width="14" height="9" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.5" />
          <path d="M10 46H54" stroke="#92400E" strokeWidth="4" />
        </svg>
      );
  }
}

export function PandaDetectiveFace({
  mood = 'encourage',
  className = 'w-14 h-14',
}: {
  mood?: 'encourage' | 'celebrate';
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
      {/* Ears */}
      <circle cx="20" cy="24" r="10" fill="#1E293B" />
      <circle cx="60" cy="24" r="10" fill="#1E293B" />
      {/* Head */}
      <circle cx="40" cy="44" r="24" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
      {/* Detective Hat */}
      <path d="M16 28C22 14 58 14 64 28H16Z" fill="#C28E5C" stroke="#78350F" strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M12 28H68" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="40" cy="14" r="3" fill="#78350F" />
      {/* Eye Patches */}
      <ellipse cx="30" cy="42" rx="7" ry="6" transform="rotate(-12 30 42)" fill="#1E293B" />
      <ellipse cx="50" cy="42" rx="7" ry="6" transform="rotate(12 50 42)" fill="#1E293B" />
      {/* Eyes */}
      {mood === 'celebrate' ? (
        <>
          <path d="M27 42C28.5 39.5 31.5 39.5 33 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M47 42C48.5 39.5 51.5 39.5 53 42" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="30" cy="41.5" r="2.5" fill="#FFFFFF" />
          <circle cx="50" cy="41.5" r="2.5" fill="#FFFFFF" />
        </>
      )}
      {/* Cheeks */}
      <circle cx="22" cy="50" r="3.5" fill="#FDA4AF" opacity="0.7" />
      <circle cx="58" cy="50" r="3.5" fill="#FDA4AF" opacity="0.7" />
      {/* Nose & Smile */}
      <ellipse cx="40" cy="48" rx="3.5" ry="2.5" fill="#1E293B" />
      {mood === 'celebrate' ? (
        <path d="M33 52C35 58 45 58 47 52H33Z" fill="#FB7185" stroke="#1E293B" strokeWidth="2" />
      ) : (
        <path d="M34 53C36.5 56 43.5 56 46 53" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      )}
    </svg>
  );
}
