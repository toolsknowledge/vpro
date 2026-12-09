import { useCallback, useState } from 'react';
import toast from 'react-hot-toast';
import useLMS from '../../hooks/useLMS';

export default function useMaterialActions() {
  const { logActivity } = useLMS();
  const [preview, setPreview] = useState(null);

  const download = useCallback(
    (material) => {
      const a = document.createElement('a');
      a.href = material.url;
      a.download = material.fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      logActivity('download', `Downloaded ${material.title} PDF`);
      toast.success(`Downloading ${material.fileName}`);
    },
    [logActivity],
  );

  return { download, preview, openPreview: setPreview, closePreview: () => setPreview(null) };
}
