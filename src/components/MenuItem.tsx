
import Image from 'next/image';

interface MenuItemProps {
  name: string;
  description: string;
  price: string;
  imageUrl?: string;
}

export default function MenuItem({ name, description, price, imageUrl }: MenuItemProps) {
  return (
    <div className="menu-item shadow-sm" style={{
      display: 'flex',
      gap: '1rem',
      padding: '1rem',
      backgroundColor: 'hsl(var(--card))',
      color: 'hsl(var(--card-foreground))',
      borderRadius: 'var(--radius)',
      border: '1px solid hsl(var(--border))',
      marginBottom: '1rem'
    }}>
      {imageUrl && (
        <div style={{ flexShrink: 0, width: '100px', height: '100px', position: 'relative', borderRadius: 'calc(var(--radius) - 2px)', overflow: 'hidden', backgroundColor: 'hsl(var(--muted))' }}>
          <Image
            src={imageUrl}
            alt={name}
            fill
            sizes="100px"
            style={{ objectFit: 'cover' }}
            // Fallback strategy could be added here or via error handling
          />
        </div>
      )}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div className="flex justify-between items-start gap-2">
            <h3 className="text-h3" style={{ marginBottom: '0.25rem' }}>{name}</h3>
            <span className="text-h3" style={{ color: 'hsl(var(--primary))' }}>{price}</span>
          </div>
          <p className="text-sm text-muted" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}
