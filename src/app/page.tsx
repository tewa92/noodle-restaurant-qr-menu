
import { getMenuData } from '@/lib/googleSheets';
import MenuList from '@/components/MenuList';
import ThemeToggle from '@/components/ThemeToggle';

// Revalidate data every 60 seconds
export const revalidate = 60;

export default async function Home() {
  const menuItems = await getMenuData();

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'hsl(var(--background))' }}>
      <header style={{ 
        padding: '2rem 1rem', 
        textAlign: 'center', 
        backgroundColor: 'hsl(var(--card))',
        borderBottom: '1px solid hsl(var(--border))'
      }}>
        <h1 className="text-h1" style={{ color: 'hsl(var(--primary))', marginBottom: '0.5rem' }}>Noodle Restaurant</h1>
        <p className="text-body text-muted">Scan, Browse, Enjoy.</p>
      </header>

      <MenuList items={menuItems} />
      
      <ThemeToggle />
    </div>
  );
}
