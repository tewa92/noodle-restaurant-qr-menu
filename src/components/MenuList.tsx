
import MenuItem from './MenuItem';
import CategoryNav from './CategoryNav';

interface MenuItemData {
  id: string;
  name: string;
  description: string;
  price: string;
  category: string;
  imageUrl?: string;
  available: boolean;
  order: number;
}

interface MenuListProps {
  items: MenuItemData[];
}

const ORDERED_CATEGORIES = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Fasting (Vegan)',
  'Non-Fasting (Meat & Dairy)',
  'Soft Drinks',
  'Juices'
];

export default function MenuList({ items }: MenuListProps) {
  // Group items by category
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItemData[]>);

  // Filter categories that have items and sort based on ORDERED_CATEGORIES
  const activeCategories = ORDERED_CATEGORIES.filter(cat => groupedItems[cat] && groupedItems[cat].length > 0);
  
  // Add any categories present in data but not in ordered list to the end
  Object.keys(groupedItems).forEach(cat => {
    if (!ORDERED_CATEGORIES.includes(cat) && !activeCategories.includes(cat)) {
      activeCategories.push(cat);
    }
  });

  if (items.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>
        <p className="text-body text-muted">No menu items available at the moment.</p>
      </div>
    );
  }

  return (
    <>
      <CategoryNav categories={activeCategories} />
      
      <main className="container" style={{ paddingBottom: '5rem' }}>
        {activeCategories.map((category) => (
          <section key={category} id={category} style={{ scrollMarginTop: '100px', marginBottom: '3rem' }}>
            <h2 className="text-h2" style={{ 
              marginBottom: '1rem', 
              paddingTop: '1rem', 
              borderBottom: '2px solid hsl(var(--primary))',
              display: 'inline-block'
            }}>
              {category}
            </h2>
            <div>
              {groupedItems[category].map((item) => (
                <MenuItem
                  key={item.id}
                  name={item.name}
                  description={item.description}
                  price={item.price}
                  imageUrl={item.imageUrl}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
