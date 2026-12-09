import { NavLink } from 'react-router-dom';
import { ChevronsLeft, ChevronsRight, X } from 'lucide-react';
import Logo from '../common/Logo';
import ProgressBar from '../common/ProgressBar';
import { navItems } from '../../routes/navItems';
import useLMS from '../../hooks/useLMS';

function NavItem({ item, compact, onNavigate }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      onClick={onNavigate}
      title={compact ? item.label : undefined}
      className={({ isActive }) =>
        `group relative flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors ${compact ? 'justify-center' : ''} ${
          isActive ? 'bg-brand-50 text-brand-700' : 'text-ink-600 hover:bg-ink-50 hover:text-ink-900'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {isActive && <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-brand-500" />}
          <Icon size={19} className={`shrink-0 ${isActive ? 'text-brand-600' : 'text-ink-400 group-hover:text-ink-600'}`} />
          {!compact && <span className="truncate">{item.label}</span>}
        </>
      )}
    </NavLink>
  );
}

export default function Sidebar({ mobileOpen, onClose }) {
  const { collapsed, setCollapsed, progress } = useLMS();

  const content = (compact, isMobile) => (
    <div className="flex h-full flex-col">
      <div className={`flex h-[72px] shrink-0 items-center border-b border-ink-100 ${compact ? 'justify-center' : 'justify-between px-5'}`}>
        <Logo variant={compact ? 'icon' : 'full'} width={compact ? 28 : 118} />
        {isMobile && (
          <button className="btn-ghost btn-sm !px-2" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
        )}
      </div>
      <nav className="scroll-thin flex-1 space-y-1 overflow-y-auto p-3" aria-label="Main navigation">
        {navItems.map((item) => <NavItem key={item.to} item={item} compact={compact} onNavigate={onClose} />)}
      </nav>
      {!compact && (
        <div className="m-3 rounded-2xl bg-ink-800 p-4 text-white">
          <p className="text-xs text-ink-300">Course progress</p>
          <p className="mt-0.5 text-lg font-bold">{progress}%</p>
          <ProgressBar value={progress} size="sm" className="mt-2 [&>div:first-child]:bg-white/15" />
          <p className="mt-2 text-xs text-ink-300">Full Stack Development</p>
        </div>
      )}
      {!isMobile && (
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="mx-3 mb-3 flex min-h-[40px] items-center justify-center gap-2 rounded-xl text-xs font-medium text-ink-500 hover:bg-ink-50"
          aria-label={compact ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {compact ? <ChevronsRight size={18} /> : <><ChevronsLeft size={18} /> Collapse</>}
        </button>
      )}
    </div>
  );

  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-30 hidden border-r border-ink-100 bg-white transition-[width] duration-200 lg:block ${collapsed ? 'w-[76px]' : 'w-[264px]'}`}>
        {content(collapsed, false)}
      </aside>
      <div className={`fixed inset-0 z-50 lg:hidden ${mobileOpen ? '' : 'pointer-events-none'}`} aria-hidden={!mobileOpen}>
        <div className={`absolute inset-0 bg-ink-900/50 transition-opacity ${mobileOpen ? 'opacity-100' : 'opacity-0'}`} onClick={onClose} />
        <aside className={`absolute inset-y-0 left-0 w-[280px] max-w-[85vw] bg-white shadow-lift transition-transform duration-200 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          {content(false, true)}
        </aside>
      </div>
    </>
  );
}
