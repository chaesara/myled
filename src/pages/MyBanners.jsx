import React, { useMemo, useState } from 'react';
import { ANIMATION_MODES } from '../engine/animationModes.js';
import { BannerCard } from '../components/BannerCard.jsx';
import { GlassCard } from '../components/GlassCard.jsx';
import { PlusCircleIcon, SearchIcon } from '../components/Icons.jsx';

export function MyBanners({
  banners,
  settings,
  onCreateNew,
  onPlayFullscreen,
  onEdit,
  onDuplicate,
  onDeleteRequest,
}) {
  const [query, setQuery] = useState('');
  const [modeFilter, setModeFilter] = useState('all');

  const filteredBanners = useMemo(() => {
    const q = query.trim().toLowerCase();
    return banners.filter((banner) => {
      const matchesMode = modeFilter === 'all' || banner.animationMode === modeFilter;
      const matchesQuery = !q || banner.text.toLowerCase().includes(q);
      return matchesMode && matchesQuery;
    });
  }, [banners, query, modeFilter]);

  return (
    <div className="page-enter" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <header className="page-header">
        <div>
          <h1 className="page-title">My Banners</h1>
          <p className="page-subtitle">
            {banners.length} {banners.length === 1 ? 'banner' : 'banners'} saved offline
          </p>
        </div>

        <button
          type="button"
          data-testid="my-banners-new-btn"
          className="btn btn--primary btn--sm"
          onClick={onCreateNew}
        >
          <PlusCircleIcon size={16} />
          <span>New</span>
        </button>
      </header>

      {/* Search & Mode Filter */}
      <GlassCard padding="14px" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
          <span
            style={{
              position: 'absolute',
              left: '13px',
              color: 'var(--text-muted)',
              display: 'inline-flex',
              pointerEvents: 'none',
            }}
          >
            <SearchIcon size={17} />
          </span>
          <input
            type="search"
            data-testid="banners-search-input"
            className="glass-input"
            style={{ paddingLeft: '38px' }}
            placeholder="Search saved banners..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', gap: '7px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn--sm ${modeFilter === 'all' ? 'btn--cyan' : 'btn--glass'}`}
            onClick={() => setModeFilter('all')}
          >
            All ({banners.length})
          </button>
          {ANIMATION_MODES.map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`btn btn--sm ${modeFilter === mode.id ? 'btn--cyan' : 'btn--glass'}`}
              onClick={() => setModeFilter(mode.id)}
            >
              {mode.shortLabel}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Banner Grid or Helpful Fallback */}
      {filteredBanners.length > 0 ? (
        <div className="grid-2">
          {filteredBanners.map((banner) => (
            <BannerCard
              key={banner.id}
              banner={banner}
              reducedMotion={settings.reducedMotion}
              onPlayFullscreen={onPlayFullscreen}
              onEdit={onEdit}
              onDuplicate={onDuplicate}
              onDelete={onDeleteRequest}
            />
          ))}
        </div>
      ) : (
        <GlassCard padding="24px" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
            {banners.length === 0 ? 'Your banner library is empty' : 'No banners match your filter'}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '340px' }}>
            {banners.length === 0
              ? 'Design a futuristic glowing LED banner and save it here for instant playback.'
              : 'Try clearing your search query or switching back to All modes.'}
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {banners.length > 0 && (
              <button
                type="button"
                className="btn btn--glass btn--sm"
                onClick={() => {
                  setQuery('');
                  setModeFilter('all');
                }}
              >
                Reset Filter
              </button>
            )}
            <button type="button" className="btn btn--primary btn--sm" onClick={onCreateNew}>
              <PlusCircleIcon size={16} />
              <span>Create Banner</span>
            </button>
          </div>
        </GlassCard>
      )}
    </div>
  );
}
