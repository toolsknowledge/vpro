import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Menu } from 'lucide-react';
import { getPageMeta } from '../../routes/breadcrumbs';
import GlobalSearch from './GlobalSearch';
import NotificationMenu from './NotificationMenu';
import ProfileMenu from './ProfileMenu';

export default function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  const { title, crumbs } = getPageMeta(pathname);

  return (
    <header className="sticky top-0 z-20 border-b border-ink-100 bg-white/90 backdrop-blur">
      <div className="flex h-[72px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <button className="btn-ghost !px-2.5 lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu size={22} /></button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold text-ink-900 sm:text-lg">{title}</p>
          <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-xs text-ink-400 sm:flex">
            {crumbs.map((c, i) => (
              <Fragment key={`${c.label}-${i}`}>
                {i > 0 && <ChevronRight size={12} />}
                {c.to ? <Link to={c.to} className="hover:text-brand-600">{c.label}</Link> : <span className="max-w-[260px] truncate text-ink-600">{c.label}</span>}
              </Fragment>
            ))}
          </nav>
        </div>
        <GlobalSearch />
        <NotificationMenu />
        <ProfileMenu />
      </div>
    </header>
  );
}
