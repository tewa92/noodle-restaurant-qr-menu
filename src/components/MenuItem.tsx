
'use client';

import Image from 'next/image';

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  imageUrl?: string;
}

export default function MenuItem({ name, description, price, imageUrl }: MenuItemProps) {
  return (
    <div 
      className="menu-item shadow-sm"
      role="button"
      tabIndex={0}
      style={{
        display: 'flex',
        gap: '1rem',
        padding: '1rem',
        backgroundColor: 'hsl(var(--card))',
        color: 'hsl(var(--card-foreground))',
        borderRadius: 'var(--radius)',
        border: '1px solid hsl(var(--border))',
        marginBottom: '1rem',
        cursor: 'pointer',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease',
        position: 'relative',
        overflow: 'hidden', // Contain effects
      }}
    >
      <style jsx>{`
        /* Default (Mobile/Touch) Active State */
        .menu-item:active {
          transform: scale(0.98);
          background-color: hsl(var(--muted) / 0.5);
        }

        /* Desktop Hover State - Only apply on devices that support hover */
        @media (hover: hover) {
          .menu-item:hover {
            transform: scale(1.02);
            box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
            background-color: hsl(var(--muted) / 0.5);
            cursor: pointer;
          }
        }

        /* Focus State for accessibility */
        .menu-item:focus-visible {
          outline: 2px solid hsl(var(--primary));
          transform: scale(1.02);
        }
      `}</style>
      
      {imageUrl && (
        <div style={{ flexShrink: 0, width: '100px', height: '100px', position: 'relative', borderRadius: 'calc(var(--radius) - 2px)', overflow: 'hidden', backgroundColor: 'hsl(var(--muted))' }}>
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="100px"
            style={{ objectFit: 'cover' }}
          />
        </div>
      )}
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        <div className="flex justify-between items-start gap-2">
          <h3 className="text-h3" style={{ fontSize: '1.1rem', fontWeight: 600 }}>{name}</h3>
          <span className="text-h3" style={{ color: 'hsl(var(--primary))', whiteSpace: 'nowrap' }}>{price}</span>
        </div>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
        }}>
          <p 
            className="text-sm text-muted" 
          >
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
