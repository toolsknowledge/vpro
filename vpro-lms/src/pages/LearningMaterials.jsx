import { useMemo, useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import SearchInput from '../components/common/SearchInput';
import Select from '../components/common/Select';
import MaterialList from '../components/materials/MaterialList';
import { materials } from '../data/materialsData';
import { modules } from '../data/modulesData';

const options = [
  { value: 'all', label: 'All modules' },
  ...modules.filter((m) => materials.some((x) => x.moduleId === m.id)).map((m) => ({ value: m.id, label: m.title })),
  { value: 'general', label: 'General' },
];

export default function LearningMaterials() {
  const [query, setQuery] = useState('');
  const [moduleId, setModuleId] = useState('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return materials.filter((m) => (moduleId === 'all' || m.moduleId === moduleId) && (!q || m.title.toLowerCase().includes(q) || m.description.toLowerCase().includes(q)));
  }, [query, moduleId]);

  return (
    <div>
      <PageHeader title="Learning Materials" subtitle="Preview or download the PDF notes shared by your instructor." />
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_220px]">
        <SearchInput value={query} onChange={setQuery} placeholder="Search materials…" />
        <Select label="Filter by module" value={moduleId} onChange={setModuleId} options={options} />
      </div>
      <p className="muted mb-3">{filtered.length} {filtered.length === 1 ? 'material' : 'materials'}</p>
      <MaterialList materials={filtered} onClear={() => { setQuery(''); setModuleId('all'); }} />
    </div>
  );
}
