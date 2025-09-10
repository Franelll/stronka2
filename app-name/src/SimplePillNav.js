import React, { useState } from 'react';

const PillNav = ({ 
  logo,
  logoAlt = "Logo",
  items = [], 
  activeHref = "/",
  className = "",
  baseColor = "#f3f4f6",
  pillColor = "#1f2937", 
  hoveredPillTextColor = "#ffffff",
  pillTextColor = "#ffffff"
}) => {
  const [activeItem, setActiveItem] = useState(activeHref);
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  const handleItemClick = (item, index) => {
    setActiveItem(item.href);
    console.log(`Clicked on ${item.label}`);
  };

  return (
    <div 
      className={`flex items-center space-x-4 px-6 py-3 rounded-full shadow-lg backdrop-blur-sm border ${className}`}
      style={{ backgroundColor: baseColor }}
    >
      {logo && (
        <img 
          src={logo} 
          alt={logoAlt} 
          className="h-8 w-8 object-contain"
        />
      )}
      
      <div className="flex items-center space-x-2">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={() => handleItemClick(item, index)}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(-1)}
            className={`
              px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-out
              transform hover:scale-105 relative overflow-hidden
              ${activeItem === item.href ? 'shadow-md' : ''}
            `}
            style={{
              backgroundColor: activeItem === item.href ? pillColor : 'transparent',
              color: activeItem === item.href 
                ? pillTextColor 
                : hoveredIndex === index 
                  ? hoveredPillTextColor 
                  : '#6b7280',
            }}
          >
            <span className="relative z-10">{item.label}</span>
            {hoveredIndex === index && activeItem !== item.href && (
              <div 
                className="absolute inset-0 rounded-full opacity-10 transition-opacity duration-200"
                style={{ backgroundColor: pillColor }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default PillNav;
