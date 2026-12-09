import { useState } from 'react';
import { BookOpen, CheckCircle2, Mail, Pencil, RotateCcw, Save, Trophy, X } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Avatar from '../components/common/Avatar';
import Badge from '../components/common/Badge';
import ProgressBar from '../components/common/ProgressBar';
import ConfirmDialog from '../components/common/ConfirmDialog';
import useLMS from '../hooks/useLMS';
import { formatDate } from '../utils/format';

const editable = [
  { key: 'name', label: 'Full name', type: 'text' },
  { key: 'email', label: 'Email', type: 'email' },
  { key: 'phone', label: 'Phone', type: 'tel' },
  { key: 'location', label: 'Location', type: 'text' },
];

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Name must be at least 2 characters.';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'Enter a valid email address.';
  if (v.phone && !/^[+\d][\d\s-]{6,17}$/.test(v.phone)) e.phone = 'Enter a valid phone number.';
  if (v.bio.length > 200) e.bio = 'Bio must be 200 characters or fewer.';
  return e;
}

export default function Profile() {
  const { profile, updateProfile, progress, completedCount, quizStats, attempts, resetDemo } = useLMS();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [errors, setErrors] = useState({});
  const [confirmReset, setConfirmReset] = useState(false);

  const start = () => { setForm(profile); setErrors({}); setEditing(true); };
  const save = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    updateProfile({ ...form, name: form.name.trim(), email: form.email.trim() });
    setEditing(false);
  };

  const info = [
    ['Student ID', profile.studentId],
    ['Course', profile.course],
    ['Instructor', profile.instructor],
    ['Enrollment date', formatDate(profile.enrollmentDate)],
    ['Course duration', `${profile.courseDurationDays} Days`],
    ['Status', <Badge key="s" tone="success">{profile.status}</Badge>],
  ];

  return (
    <div>
      <PageHeader title="My Profile" subtitle="Manage your personal information. Changes are saved on this device." />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <section className="card card-pad text-center">
            <Avatar name={profile.name} size={96} className="mx-auto" />
            <h2 className="mt-4 text-xl font-bold">{profile.name}</h2>
            <p className="muted flex items-center justify-center gap-1.5"><Mail size={14} /> {profile.email}</p>
            <div className="mt-3"><Badge tone="brand">{profile.studentId}</Badge></div>
            <p className="mt-4 text-sm text-ink-600">{profile.bio}</p>
          </section>
          <section className="card card-pad">
            <h2 className="mb-4 text-base font-semibold">Learning statistics</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3"><CheckCircle2 size={16} className="text-emerald-500" /><span className="flex-1 text-ink-600">Sessions completed</span><b>{completedCount}</b></li>
              <li className="flex items-center gap-3"><Trophy size={16} className="text-brand-600" /><span className="flex-1 text-ink-600">Average quiz score</span><b>{quizStats.average}%</b></li>
              <li className="flex items-center gap-3"><BookOpen size={16} className="text-ink-500" /><span className="flex-1 text-ink-600">Quiz attempts</span><b>{attempts.length}</b></li>
            </ul>
            <ProgressBar value={progress} showLabel className="mt-4" />
          </section>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <section className="card card-pad">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-base font-semibold">Personal information</h2>
              {!editing && <button className="btn-secondary btn-sm" onClick={start}><Pencil size={14} /> Edit profile</button>}
            </div>
            {editing ? (
              <form onSubmit={save} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  {editable.map((f) => (
                    <div key={f.key}>
                      <label htmlFor={f.key} className="mb-1.5 block text-sm font-medium">{f.label}</label>
                      <input id={f.key} type={f.type} className={`input ${errors[f.key] ? '!border-red-400' : ''}`} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} />
                      {errors[f.key] && <p className="mt-1 text-xs text-red-600">{errors[f.key]}</p>}
                    </div>
                  ))}
                </div>
                <div>
                  <label htmlFor="bio" className="mb-1.5 block text-sm font-medium">Bio <span className="font-normal text-ink-400">({form.bio.length}/200)</span></label>
                  <textarea id="bio" rows={3} className={`input ${errors.bio ? '!border-red-400' : ''}`} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} />
                  {errors.bio && <p className="mt-1 text-xs text-red-600">{errors.bio}</p>}
                </div>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button type="submit" className="btn-primary"><Save size={16} /> Save changes</button>
                  <button type="button" className="btn-secondary" onClick={() => setEditing(false)}><X size={16} /> Cancel</button>
                </div>
              </form>
            ) : (
              <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {[['Full name', profile.name], ['Email', profile.email], ['Phone', profile.phone || '—'], ['Location', profile.location || '—']].map(([k, v]) => (
                  <div key={k}><dt className="text-xs text-ink-400">{k}</dt><dd className="mt-0.5 break-words text-sm font-medium text-ink-800">{v}</dd></div>
                ))}
              </dl>
            )}
          </section>

          <section className="card card-pad">
            <h2 className="mb-5 text-base font-semibold">Enrolled course</h2>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {info.map(([k, v]) => (
                <div key={k}><dt className="text-xs text-ink-400">{k}</dt><dd className="mt-0.5 text-sm font-medium text-ink-800">{v}</dd></div>
              ))}
            </dl>
          </section>

          <section className="card card-pad flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div><h2 className="text-base font-semibold">Demo data</h2><p className="muted">Restore the original sample progress, quizzes, activity and profile.</p></div>
            <button className="btn-secondary" onClick={() => setConfirmReset(true)}><RotateCcw size={16} /> Reset demo data</button>
          </section>
        </div>
      </div>
      <ConfirmDialog open={confirmReset} title="Reset demo data?" message="All local changes (progress, quiz attempts, activity and profile edits) will be replaced with the original sample data." confirmLabel="Reset data" onCancel={() => setConfirmReset(false)} onConfirm={() => { resetDemo(); setConfirmReset(false); setEditing(false); }} />
    </div>
  );
}
