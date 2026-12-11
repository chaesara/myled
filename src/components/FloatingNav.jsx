import React from 'react';
import { HomeIcon, LayersIcon, PlusCircleIcon, SettingsIcon } from './Icons.jsx';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'create', label: 'Create', Icon: PlusCircleIcon },
  { id: 'banners', label: 'My Banners', Icon: LayersIcon },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
];

export function FloatingNav({ activeTab, onNavigate }) {
  return (
    <nav className="floating-nav-wrap" aria-label="Main navigation">
      <div className="floating-nav">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              data-testid={`nav-${id}`}
              className={`floating-nav__item ${isActive ? 'floating-nav__item--active' : ''}`}
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon size={20} />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
