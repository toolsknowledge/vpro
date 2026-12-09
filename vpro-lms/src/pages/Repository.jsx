import { Download, ExternalLink, FolderOpen, MousePointerClick, Code2 } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import RepositoryCard from '../components/courses/RepositoryCard';

const steps = [
  { icon: MousePointerClick, title: 'Click Access Repository', text: 'Use the orange button above – GitHub opens in a new browser tab.' },
  { icon: ExternalLink, title: 'Open the GitHub repository', text: 'You will land on the VPRO repository home page.' },
  { icon: FolderOpen, title: 'Browse the available folders', text: 'Each folder maps to a course module and its practical examples.' },
  { icon: Code2, title: 'Access source code', text: 'Open any file to read the code shared during recorded sessions.' },
  { icon: Download, title: 'Download or clone', text: 'Use the green Code button on GitHub to download a ZIP or clone with Git.' },
];

export default function Repository() {
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader title="GitHub Repository" subtitle="Source code and resources for the Full Stack Development course." />
      <RepositoryCard />
      <section className="card card-pad mt-6">
        <h2 className="mb-5 text-base font-semibold">How to use the repository</h2>
        <ol className="space-y-5">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-500 text-sm font-bold text-white">{i + 1}</span>
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold text-ink-900"><s.icon size={16} className="text-brand-600" /> {s.title}</p>
                <p className="muted mt-0.5">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-6 rounded-xl bg-ink-50 p-4 text-xs text-ink-500">Tip: to clone from your terminal run <code className="rounded bg-white px-1.5 py-0.5 font-mono text-ink-700">git clone https://github.com/toolsknowledge/vpro.git</code></p>
      </section>
    </div>
  );
}
