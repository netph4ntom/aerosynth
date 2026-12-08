import type { MemberSocials } from '@/types';

const SOCIAL_FIELDS: ReadonlyArray<{
  key: keyof MemberSocials;
  label: string;
  placeholder: string;
}> = [
  { key: 'instagram', label: 'Instagram', placeholder: '@username atau URL' },
  { key: 'linkedin', label: 'LinkedIn', placeholder: 'linkedin.com/in/...' },
  { key: 'github', label: 'GitHub', placeholder: '@username atau URL' },
];

interface SocialInputsProps {
  socials: MemberSocials;
  onChange: (key: keyof MemberSocials, value: string) => void;
}

export function SocialInputs({ socials, onChange }: SocialInputsProps) {
  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
      {SOCIAL_FIELDS.map((field) => (
        <div key={field.key}>
          <label
            htmlFor={`social-${field.key}`}
            className="mb-1 block text-[11px] font-medium text-muted"
          >
            {field.label}
          </label>
          <input
            id={`social-${field.key}`}
            type="text"
            value={socials[field.key] ?? ''}
            onChange={(event) => onChange(field.key, event.target.value)}
            placeholder={field.placeholder}
            className="w-full rounded-lg border border-border bg-bg px-2.5 py-1.5 text-xs text-text placeholder:text-muted focus:border-gold focus:ring-2 focus:ring-gold focus:outline-none"
          />
        </div>
      ))}
    </div>
  );
}

