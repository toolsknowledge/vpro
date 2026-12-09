import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronDown, LogOut, RotateCcw, UserCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import Avatar from '../common/Avatar';
import ConfirmDialog from '../common/ConfirmDialog';
import useClickOutside from '../../hooks/useClickOutside';
import useLMS from '../../hooks/useLMS';

export default function ProfileMenu() {
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();
  const { profile, setAuthed, resetDemo } = useLMS();
  useClickOutside(ref, () => setOpen(false), open);

  const logout = () => {
    setAuthed(false);
    toast.success('Signed out');
    navigate('/login');
  };

  return (
    <div ref={ref} className="relative">
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-ink-50 sm:pr-3" aria-expanded={open} aria-label="Profile menu">
        <Avatar name={profile.name} size={36} />
        <span className="hidden text-left leading-tight md:block">
          <span className="block max-w-[140px] truncate text-sm font-semibold text-ink-800">{profile.name}</span>
          <span className="block text-xs text-ink-400">{profile.studentId}</span>
        </span>
        <ChevronDown size={16} className="hidden text-ink-400 sm:block" />
      </button>
      {open && (
        <div className="fade-up absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-lift">
          <div className="border-b border-ink-100 px-4 py-3">
            <p className="truncate text-sm font-semibold">{profile.name}</p>
            <p className="truncate text-xs text-ink-400">{profile.email}</p>
          </div>
          <div className="p-1.5">
            <Link to="/profile" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-700 hover:bg-ink-50"><UserCircle size={16} /> My Profile</Link>
            <button onClick={() => { setOpen(false); setConfirmReset(true); }} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-ink-700 hover:bg-ink-50"><RotateCcw size={16} /> Reset demo data</button>
            <button onClick={logout} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 hover:bg-red-50"><LogOut size={16} /> Sign out</button>
          </div>
        </div>
      )}
      <ConfirmDialog
        open={confirmReset}
        title="Reset demo data?"
        message="This restores the original sample progress, quiz attempts, activity and profile. Your current local changes will be lost."
        confirmLabel="Reset data"
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => { resetDemo(); setConfirmReset(false); }}
      />
    </div>
  );
}
