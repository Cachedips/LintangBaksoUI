
'use client';

import { useRef, useState } from 'react';
import {
  CalendarDays,
  FileUp,
  LoaderCircle,
  Upload,
} from 'lucide-react';

import SalesPreview from './SalesPreview';
import { uploadSalesFile } from '@/lib/services/sales.service';
import { ApiRequestError } from '@/lib/api';
import type { SalesUploadResult } from '@/lib/types';

type SalesUploadProps = {
  onSuccess: (result: SalesUploadResult) => void;
};

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export default function SalesUpload({
  onSuccess,
}: SalesUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [reportDate, setReportDate] = useState('');
  const [error, setError] = useState('');
  const [details, setDetails] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  function validateFile(selectedFile: File): boolean {
    setError('');
    setDetails([]);

    const validExtension = /\.(csv|xlsx)$/i.test(
      selectedFile.name,
    );

    if (!validExtension) {
      setFile(null);
      setError('Format file harus CSV atau XLSX.');
      return false;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      setFile(null);
      setError('Ukuran file maksimal 5 MB.');
      return false;
    }

    if (selectedFile.size === 0) {
      setFile(null);
      setError('File tidak boleh kosong.');
      return false;
    }

    setFile(selectedFile);
    return true;
  }

  function handleFileChange(
    event: React.ChangeEvent<HTMLInputElement>,
  ) {
    const selectedFile = event.target.files?.[0];

    if (selectedFile) {
      validateFile(selectedFile);
    }

    event.target.value = '';
  }

  function handleDrop(event: React.DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);

    const selectedFile = event.dataTransfer.files?.[0];

    if (selectedFile) {
      validateFile(selectedFile);
    }
  }

  async function handleUpload() {
    if (!file) {
      setError('Silakan pilih file terlebih dahulu.');
      return;
    }

    if (!reportDate) {
      setError('Tanggal laporan wajib diisi.');
      return;
    }

    setLoading(true);
    setError('');
    setDetails([]);

    try {
      const result = await uploadSalesFile(file, reportDate);

      onSuccess(result);

      setFile(null);
      setReportDate('');
    } catch (err) {
      if (err instanceof ApiRequestError) {
        setError(err.message);
        setDetails(
          err.details?.map((item) => item.message) ?? [],
        );
      } else {
        setError('Tidak dapat menghubungi server.');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="sales-upload-card">
      <div className="sales-section-heading">
        <div className="sales-section-icon">
          <FileUp size={22} />
        </div>

        <div>
          <h3 className="sales-section-title">
            Upload Data Penjualan
          </h3>
          <p className="sales-section-description">
            Unggah laporan penjualan untuk diproses sistem.
          </p>
        </div>
      </div>

      <div
        className={`sales-dropzone ${
          dragging ? 'sales-dropzone--active' : ''
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
      >
        <div className="sales-dropzone-icon">
          <Upload size={30} />
        </div>

        <p className="sales-dropzone-title">
          Tarik dan letakkan file di sini
        </p>

        <p className="sales-dropzone-description">
          atau pilih file dari perangkat kamu
        </p>

        <button
          type="button"
          className="sales-select-button"
          onClick={() => inputRef.current?.click()}
          disabled={loading}
        >
          Pilih File
        </button>

        <input
          ref={inputRef}
          type="file"
          accept=".csv,.xlsx"
          hidden
          disabled={loading}
          onChange={handleFileChange}
        />

        <p className="sales-file-requirement">
          Format CSV atau XLSX · Maksimal 5 MB
        </p>
      </div>

      {file && (
        <SalesPreview
          file={file}
          onRemove={() => setFile(null)}
        />
      )}

      <div className="sales-date-field">
        <label htmlFor="reportDate">
          <CalendarDays size={17} />
          Tanggal Laporan
        </label>

        <input
          id="reportDate"
          type="date"
          value={reportDate}
          disabled={loading}
          onChange={(event) => setReportDate(event.target.value)}
        />
      </div>

      {error && (
        <div className="sales-error" role="alert">
          <p>{error}</p>

          {details.map((item, index) => (
            <p key={index}>• {item}</p>
          ))}
        </div>
      )}

      <button
        type="button"
        className="sales-upload-button"
        onClick={handleUpload}
        disabled={!file || !reportDate || loading}
      >
        {loading ? (
          <>
            <LoaderCircle size={18} className="sales-spinner" />
            Mengunggah...
          </>
        ) : (
          <>
            <Upload size={18} />
            Upload Data Penjualan
          </>
        )}
      </button>
    </section>
  );
}
