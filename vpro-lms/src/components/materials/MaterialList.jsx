import { Download } from 'lucide-react';
import EmptyState from '../common/EmptyState';
import Modal from '../common/Modal';
import MaterialCard from './MaterialCard';
import useMaterialActions from './useMaterialActions';

export default function MaterialList({ materials, compact = false, onClear }) {
  const { download, preview, openPreview, closePreview } = useMaterialActions();

  if (!materials.length) {
    return <EmptyState title="No materials found" message="Try a different search term or module filter." action={onClear && <button className="btn-primary" onClick={onClear}>Clear filters</button>} />;
  }
  return (
    <>
      <div className="space-y-3">
        {materials.map((m) => <MaterialCard key={m.id} material={m} compact={compact} onDownload={download} onPreview={openPreview} />)}
      </div>
      <Modal
        open={Boolean(preview)}
        onClose={closePreview}
        title={preview?.fileName ?? ''}
        size="xl"
        footer={preview && <button className="btn-primary" onClick={() => download(preview)}><Download size={16} /> Download PDF</button>}
      >
        {preview && (
          <object data={`${preview.url}#view=FitH`} type="application/pdf" className="h-[65vh] w-full rounded-lg border border-ink-100">
            <p className="p-6 text-sm text-ink-600">Your browser can't preview PDFs inline. Use the Download button instead.</p>
          </object>
        )}
      </Modal>
    </>
  );
}
