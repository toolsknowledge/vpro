import { Check, Copy, ExternalLink } from 'lucide-react';
import GithubIcon from '../common/GithubIcon';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { REPO_NAME, REPO_URL } from '../../utils/constants';

export const repoDescription = 'Learning resources, source code, practical examples, and project implementations for VPro Skills students.';

export default function RepositoryCard() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(REPO_URL);
    } catch {
      const t = document.createElement('textarea');
      t.value = REPO_URL;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    toast.success('Repository URL copied');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="card card-pad">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-ink-800 text-white"><GithubIcon size={32} /></div>
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold">{REPO_NAME}</h2>
          <p className="mt-1 text-sm text-ink-600">{repoDescription}</p>
          <div className="mt-4 flex items-center gap-2 overflow-hidden rounded-xl bg-ink-50 px-3.5 py-2.5 text-sm text-ink-700">
            <GithubIcon size={15} className="shrink-0 text-ink-400" />
            <span className="truncate font-mono text-xs sm:text-sm">{REPO_URL}</span>
          </div>
          <div className="mt-4 flex flex-col gap-2 sm:flex-row">
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="btn-primary"><ExternalLink size={16} /> Access Repository</a>
            <button className="btn-secondary" onClick={copy}>{copied ? <><Check size={16} className="text-emerald-600" /> Copied</> : <><Copy size={16} /> Copy Repository URL</>}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
