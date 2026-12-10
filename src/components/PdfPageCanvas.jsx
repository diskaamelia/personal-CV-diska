import { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

export default function PdfPageCanvas({
  url,
  pageNumber = 1,
  scale = 1.2,
  onLoadedNumPages,
  className = '',
  style = {},
}) {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    async function renderPdfPage() {
      setStatus('loading');
      try {
        const resolvedUrl = new URL(url, window.location.origin).href;
        const loadingTask = pdfjsLib.getDocument({ url: resolvedUrl });
        const pdf = await loadingTask.promise;
        if (cancelled) return;

        if (onLoadedNumPages) {
          onLoadedNumPages(pdf.numPages);
        }

        const safePage = Math.min(Math.max(1, pageNumber), pdf.numPages);
        const page = await pdf.getPage(safePage);
        if (cancelled) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: scale * dpr });
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);

        renderTask = page.render({
          canvasContext: context,
          viewport,
        });

        await renderTask.promise;
        if (!cancelled) {
          setStatus('ready');
        }
      } catch (err) {
        if (!cancelled) {
          console.error('PDF render error:', err);
          setStatus('error');
        }
      }
    }

    renderPdfPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        renderTask.cancel();
      }
    };
  }, [url, pageNumber, scale, onLoadedNumPages]);

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', ...style }}>
      {status === 'loading' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.74rem',
            color: 'var(--color-navy)',
            backgroundColor: '#f5f5fb',
          }}
        >
          Memuat sertifikat...
        </div>
      )}
      {status === 'error' && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'grid',
            placeItems: 'center',
            padding: '1rem',
            textAlign: 'center',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.75rem',
            color: 'var(--color-navy)',
            backgroundColor: '#f5f5fb',
          }}
        >
          Pratinjau tidak tersedia — buka PDF langsung
        </div>
      )}
      <canvas ref={canvasRef} className={className} style={{ display: 'block', maxWidth: '100%' }} />
    </div>
  );
}
