import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchSettings, API_BASE_URL } from '../services/api';
import { useState } from 'react';
import { Check } from 'lucide-react';

const updateSettings = async (settings) => {
  const res = await fetch(`${API_BASE_URL}/settings`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(settings),
  });
  if (!res.ok) throw new Error('Failed to update settings');
  return res.json();
};

function FieldGroup({ label, children }) {
  return (
    <div>
      <h3 className="section-heading">{label}</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, name, step, defaultValue }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      <input type="number" step={step} name={name} defaultValue={defaultValue} className="field" />
    </div>
  );
}

export default function Settings() {
  const queryClient = useQueryClient();
  const [saved, setSaved] = useState(false);
  const { data: settings, isLoading } = useQuery({ queryKey: ['settings'], queryFn: fetchSettings });

  const mutation = useMutation({
    mutationFn: updateSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const parsedData = {};
    for (const [key, value] of Object.entries(Object.fromEntries(formData.entries()))) {
      parsedData[key] = parseFloat(value);
    }
    mutation.mutate(parsedData);
  };

  if (isLoading) {
    return <div className="p-10" style={{ color: 'var(--cvd-muted)', fontSize: 13 }}>Loading settings…</div>;
  }

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">System controls</p>
          <h2 className="page-title" style={{ marginTop: 8 }}>Settings</h2>
          <p className="page-description">Configuration values used by forecasting and alert processing.</p>
        </div>
      </header>

      <form onSubmit={handleSubmit} style={{ maxWidth: 760 }}>
        <div className="panel" style={{ padding: '20px 18px' }} className="sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 sm:gap-x-16 sm:gap-y-10">

            <FieldGroup label="Energy Configuration">
              <Field label="Electricity Cost (₹ / kWh)"      name="electricityCost"       step="0.01" defaultValue={settings?.electricityCost} />
              <Field label="Energy Efficiency Target (%)"    name="energyEfficiencyTarget" step="0.1"  defaultValue={settings?.energyEfficiencyTarget} />
            </FieldGroup>

            <FieldGroup label="Anomaly Thresholds">
              <Field label="Temperature Warning (°C)"  name="tempWarningThreshold"  step="0.1" defaultValue={settings?.tempWarningThreshold} />
              <Field label="Temperature Critical (°C)" name="tempCriticalThreshold" step="0.1" defaultValue={settings?.tempCriticalThreshold} />
            </FieldGroup>

            <FieldGroup label="Forecasting">
              <Field label="Forecast Horizon (Hours)" name="forecastHorizon" step="1" defaultValue={settings?.forecastHorizon} />
            </FieldGroup>

          </div>

          <div style={{ marginTop: 32, paddingTop: 24, borderTop: '1px solid var(--cvd-border)', display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 14 }}>
            {saved && (
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--status-green)' }}>
                <Check style={{ width: 14, height: 14 }} /> Saved
              </span>
            )}
            <button
              type="submit"
              disabled={mutation.isPending}
              className="button-primary"
              style={{ padding: '9px 20px' }}
            >
              {mutation.isPending ? 'Saving…' : 'Save Configuration'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
