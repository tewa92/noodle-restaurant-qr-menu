
'use client';

import { useEffect, useState } from 'react';

interface CategoryNavProps {
  categories: string[];
}

export default function CategoryNav({ categories }: CategoryNavProps) {
  const [activeCategory, setActiveCategory] = useState(categories[0]);

  useEffect(() => {
    // Intersection Observer to update active category on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' } // Adjust margin to trigger when section is near top
    );

    categories.forEach((cat) => {
      const element = document.getElementById(cat);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [categories]);

  const scrollToCategory = (cat: string) => {
    const element = document.getElementById(cat);
    if (element) {
      // scrollIntoView with offset for sticky header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveCategory(cat);
    }
  };

  return (
    <div style={{
      position: 'sticky',
      top: 0,
      zIndex: 40,
      backgroundColor: 'hsl(var(--background) / 0.8)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid hsl(var(--border))',
      padding: '0.75rem 0',
      width: '100%',
      overflowX: 'auto',
      whiteSpace: 'nowrap',
      WebkitOverflowScrolling: 'touch',
      scrollbarWidth: 'none', // Firefox
      msOverflowStyle: 'none',  // IE 10+
    }}>
      <div className="container" style={{ display: 'flex', gap: '0.75rem', padding: '0 1rem' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => scrollToCategory(cat)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '9999px',
              border: 'none',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
              backgroundColor: activeCategory === cat ? 'hsl(var(--primary))' : 'hsl(var(--secondary))',
              color: activeCategory === cat ? 'hsl(var(--primary-foreground))' : 'hsl(var(--secondary-foreground))',
              transition: 'all 0.2s',
              flexShrink: 0,
            }}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}
