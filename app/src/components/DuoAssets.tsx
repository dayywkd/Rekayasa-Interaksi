import React from 'react';

export const UkFlagSvg: React.FC<{ width?: number }> = ({ width = 26 }) => {
  const height = Math.round(width * 0.7);
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 24 17"
      style={{ borderRadius: 4, border: '1px solid #CBD5E1', flexShrink: 0 }}
      aria-label="Bahasa Inggris"
    >
      <rect width="24" height="17" fill="#012169" />
      <path d="M0,0 L24,17 M24,0 L0,17" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M0,0 L24,17 M24,0 L0,17" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12,0 V17 M0,8.5 H24" stroke="#FFFFFF" strokeWidth="5" />
      <path d="M12,0 V17 M0,8.5 H24" stroke="#C8102E" strokeWidth="2.8" />
    </svg>
  );
};

export const FlameSvg: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12.5 2C12.5 2 18 6.5 18 12.5C18 16.64 15.31 20 12 20C8.69 20 6 16.64 6 12.5C6 10.1 7.05 7.95 8.5 6.4C8.5 6.4 8.3 9.2 10.2 10C9.8 6.8 12.5 2 12.5 2Z"
      fill="#FF9600"
    />
    <path
      d="M12 11.5C12 11.5 14.5 13.5 14.5 16C14.5 17.66 13.38 19 12 19C10.62 19 9.5 17.66 9.5 16C9.5 14.3 12 11.5 12 11.5Z"
      fill="#FFC800"
    />
  </svg>
);

export const ShieldSvg: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 2.5L4.5 5.5V11.2C4.5 16.05 7.7 20.5 12 21.8C16.3 20.5 19.5 16.05 19.5 11.2V5.5L12 2.5Z"
      fill="#1CB0F6"
      stroke="#1899D6"
      strokeWidth="1.5"
    />
    <path
      d="M9 12.2L11.2 14.4L15.4 9.8"
      stroke="#FFFFFF"
      strokeWidth="2.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const EnergySvg: React.FC<{ size?: number; color?: string }> = ({
  size = 18,
  color = '#58CC02'
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M13 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13 2Z"
      fill={color}
      stroke="#FFFFFF"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

export type OwlMood = 'happy' | 'glasses' | 'sad' | 'shield' | 'search';

export const OwlMascot: React.FC<{ mood?: OwlMood; size?: number }> = ({
  mood = 'happy',
  size = 78
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 88 88"
      style={{ flexShrink: 0 }}
      aria-label={`Maskot DuoFree (${mood})`}
    >
      <path
        d="M18 32 C18 14 31 10 44 10 C57 10 70 14 70 32 L72 60 C72 72 60 79 44 79 C28 79 16 72 16 60 Z"
        fill="#58CC02"
      />
      <path d="M22 16 L18 8 L30 14 Z" fill="#58CC02" />
      <path d="M66 16 L70 8 L58 14 Z" fill="#58CC02" />
      <ellipse cx="44" cy="60" rx="18" ry="14" fill="#89E219" />
      <circle cx="31" cy="36" r="12" fill="#FFFFFF" />
      <circle cx="57" cy="36" r="12" fill="#FFFFFF" />
      <circle cx="32.5" cy="36" r="6" fill="#1F2937" />
      <circle cx="55.5" cy="36" r="6" fill="#1F2937" />
      <circle cx="34.5" cy="33.5" r="2.2" fill="#FFFFFF" />
      <circle cx="57.5" cy="33.5" r="2.2" fill="#FFFFFF" />
      <path
        d="M40 42 L44 49 L48 42 Z"
        fill="#FF9600"
        stroke="#E08200"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <ellipse cx="34" cy="79" rx="6" ry="3.5" fill="#FF9600" />
      <ellipse cx="54" cy="79" rx="6" ry="3.5" fill="#FF9600" />

      {mood === 'sad' && (
        <>
          <path d="M23 26 L36 29" stroke="#3E7B00" strokeWidth="3" strokeLinecap="round" />
          <path d="M65 26 L52 29" stroke="#3E7B00" strokeWidth="3" strokeLinecap="round" />
          <circle cx="69" cy="64" r="11" fill="#FF4B4B" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M70 57L65 65H69.5L68.5 71L74 63H69.5L70 57Z" fill="#FFFFFF" />
        </>
      )}

      {mood === 'glasses' && (
        <>
          <circle cx="31" cy="36" r="10.5" fill="none" stroke="#1CB0F6" strokeWidth="2.6" />
          <circle cx="57" cy="36" r="10.5" fill="none" stroke="#1CB0F6" strokeWidth="2.6" />
          <line x1="41.5" y1="36" x2="46.5" y2="36" stroke="#1CB0F6" strokeWidth="2.6" />
          <rect x="26" y="64" width="36" height="16" rx="4" fill="#1CB0F6" stroke="#1899D6" strokeWidth="2" />
          <line x1="44" y1="64" x2="44" y2="80" stroke="#FFFFFF" strokeWidth="2" />
        </>
      )}

      {mood === 'shield' && (
        <>
          <path d="M24 55 Q44 63 64 55 L62 63 Q44 71 26 63 Z" fill="#1CB0F6" />
          <path
            d="M65 53 L76 57 V65 C76 72 71 77 65 79 C59 77 54 72 54 65 V57 L65 53 Z"
            fill="#1CB0F6"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <path
            d="M61 65 L64 68 L69.5 62"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </>
      )}

      {mood === 'search' && (
        <>
          <circle cx="66" cy="62" r="9" fill="#DDF4FF" stroke="#1899D6" strokeWidth="3" />
          <line x1="72" y1="69" x2="79" y2="76" stroke="#1899D6" strokeWidth="3.5" strokeLinecap="round" />
        </>
      )}

      {mood === 'happy' && (
        <>
          <path d="M12 48 Q6 36 16 32" stroke="#58CC02" strokeWidth="8" strokeLinecap="round" fill="none" />
          <path d="M76 48 Q82 36 72 32" stroke="#58CC02" strokeWidth="8" strokeLinecap="round" fill="none" />
        </>
      )}
    </svg>
  );
};
