
'use client';

import { FileSpreadsheet, FileText, X } from 'lucide-react';

type SalesPreviewProps = {
  file: File;
  onRemove: () => void;
};

export default function SalesPreview({
  file,
  onRemove,
}: SalesPreviewProps) {
  const isExcel = /\.(xlsx)$/i.test(file.name);

  const fileSize =
    file.size >= 1024 * 1024
      ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
      : `${(file.size / 1024).toFixed(1)} KB`;

  return (
    <div className="sales-preview">
      <div className="sales-preview-icon">
        {isExcel ? (
          <FileSpreadsheet size={25} />
        ) : (
          <FileText size={25} />
        )}
      </div>

      <div className="sales-preview-info">
        <p className="sales-preview-name">{file.name}</p>
        <p className="sales-preview-size">{fileSize}</p>
      </div>

      <button
        type="button"
        onClick={onRemove}
        className="sales-preview-remove"
        aria-label="Hapus file"
      >
        <X size={19} />
      </button>
    </div>
  );
}
