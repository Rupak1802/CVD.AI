import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import { fetchReports, generateReport } from '../services/api';
import { FileText, Plus, X, Download } from 'lucide-react';
import jsPDF from 'jspdf';

export default function Reports() {
  const queryClient = useQueryClient();
  const [selectedReport, setSelectedReport] = useState(null);

  const { data: reports, isLoading } = useQuery({
    queryKey: ['reports'],
    queryFn: fetchReports,
  });

  const mutation = useMutation({
    mutationFn: generateReport,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['reports'] }),
  });

  const downloadPDF = () => {
    if (!selectedReport) return;
    const doc = new jsPDF();
    doc.setLineWidth(1); doc.rect(10, 10, 190, 277);
    doc.setLineWidth(0.5); doc.rect(12, 12, 186, 273);
    doc.setFontSize(22); doc.setFont('helvetica', 'bold');
    doc.text(selectedReport.title, 20, 30);
    doc.setFontSize(11); doc.setFont('helvetica', 'normal'); doc.setTextColor(100);
    doc.text(`Type: ${selectedReport.type}`, 20, 42);
    doc.text(`Generated: ${new Date(selectedReport.generatedAt).toLocaleString()}`, 20, 48);
    doc.setDrawColor(200); doc.line(20, 54, 190, 54);
    doc.setFontSize(14); doc.setFont('helvetica', 'bold'); doc.setTextColor(30);
    doc.text('Report Summary & Metrics', 20, 68);
    doc.setFontSize(10); doc.setFont('courier', 'normal'); doc.setTextColor(50);
    let lines = [];
    try {
      const data = typeof selectedReport.data === 'string' ? JSON.parse(selectedReport.data) : selectedReport.data;
      if (typeof data === 'object' && data !== null) {
        Object.entries(data).forEach(([k, v]) => {
          const key = k.replace(/([A-Z])/g, ' $1').trim().replace(/^./, s => s.toUpperCase());
          lines.push(`${key}:\n${v}`);
        });
      } else { lines.push(String(selectedReport.data)); }
    } catch { lines.push(String(selectedReport.data)); }
    const split = doc.splitTextToSize(lines.join('\n\n'), 170);
    doc.text(split, 20, 80);
    doc.save(`Report_${selectedReport.id}.pdf`);
  };

  if (isLoading) {
    return <div className="p-10" style={{ color: 'var(--cvd-muted)', fontSize: 13 }}>Loading reports…</div>;
  }

  return (
    <div className="page page-fill min-w-0">
      <header className="page-header">
        <div>
          <p className="eyebrow">Documentation</p>
          <h2 className="page-title" style={{ marginTop: 8 }}>Reports</h2>
          <p className="page-description">Exportable operational records and optimization summaries.</p>
        </div>
        <button
          onClick={() => mutation.mutate('OPTIMIZATION')}
          disabled={mutation.isPending}
          className="button-primary"
        >
          <Plus className="w-4 h-4" />
          {mutation.isPending ? 'Generating…' : 'Generate Report'}
        </button>
      </header>

      <div className="panel overflow-x-auto flex-1">
        <div className="panel-header">
          <h3 className="panel-title">Generated reports</h3>
          <span style={{ fontSize: 11, color: 'var(--cvd-muted)' }}>PDF export available</span>
        </div>
        <table className="data-table whitespace-nowrap">
          <thead>
            <tr>
              <th>Title</th>
              <th>Type</th>
              <th>Date</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports?.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ padding: '40px 16px', textAlign: 'center', color: 'var(--cvd-muted)', fontSize: 13 }}>
                  No reports generated yet.
                </td>
              </tr>
            ) : reports?.map((report) => (
              <tr key={report.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <FileText style={{ width: 14, height: 14, color: 'var(--cvd-muted)', flexShrink: 0 }} />
                    <span style={{ fontWeight: 500 }}>{report.title}</span>
                  </div>
                </td>
                <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--cvd-muted)' }}>
                  {report.type}
                </td>
                <td style={{ fontSize: 12, color: 'var(--cvd-muted)' }}>
                  {new Date(report.generatedAt).toLocaleDateString()}
                </td>
                <td style={{ textAlign: 'right' }}>
                  <button onClick={() => setSelectedReport(report)} className="button-secondary" style={{ padding: '6px 12px' }}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Modal ── */}
      {selectedReport && (
        <div
          style={{
            position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
            zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
          }}
          onClick={() => setSelectedReport(null)}
        >
          <div
            className="panel"
            style={{ maxHeight: '90vh', width: '100%', maxWidth: 520, display: 'flex', flexDirection: 'column' }}
            onClick={e => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '20px 24px', borderBottom: '1px solid var(--cvd-border)' }}>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.025em', color: 'var(--cvd-charcoal)' }}>
                  {selectedReport.title}
                </h3>
                <p style={{ marginTop: 4, fontSize: 11, color: 'var(--cvd-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  {selectedReport.type} · {new Date(selectedReport.generatedAt).toLocaleDateString()}
                </p>
              </div>
              <button
                onClick={() => setSelectedReport(null)}
                style={{ color: 'var(--cvd-muted)', padding: 4 }}
                aria-label="Close"
              >
                <X style={{ width: 18, height: 18 }} />
              </button>
            </div>

            <div style={{ padding: '20px 24px', overflowY: 'auto', flex: 1 }}>
              <p className="section-heading">Report Data</p>
              <div style={{ background: 'var(--cvd-paper)', borderRadius: 10, padding: '16px', border: '1px solid var(--cvd-border)' }}>
                {(() => {
                  try {
                    const data = typeof selectedReport.data === 'string' ? JSON.parse(selectedReport.data) : selectedReport.data;
                    if (typeof data === 'object' && data !== null) {
                      return (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                          {Object.entries(data).map(([key, value]) => (
                            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderBottom: '1px solid var(--cvd-border)' }}>
                              <span style={{ fontSize: 12, color: 'var(--cvd-muted)', textTransform: 'capitalize' }}>
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </span>
                              <span style={{ fontSize: 12, fontWeight: 500, textAlign: 'right', maxWidth: '60%', wordBreak: 'break-word' }}>
                                {String(value)}
                              </span>
                            </div>
                          ))}
                        </div>
                      );
                    }
                    return <p style={{ fontSize: 13 }}>{String(data)}</p>;
                  } catch {
                    return <p style={{ fontSize: 13, wordBreak: 'break-all' }}>{String(selectedReport.data)}</p>;
                  }
                })()}
              </div>
            </div>

            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--cvd-border)', display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button onClick={downloadPDF} className="button-secondary">
                <Download style={{ width: 14, height: 14 }} /> Download PDF
              </button>
              <button onClick={() => setSelectedReport(null)} className="button-primary">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
