import React from 'react';
import { Bell, CheckCircle2, Info } from 'lucide-react';

export function EmailReminderCard({ user, emailReminders, onChange, onSaveSettings, emailConfigured, saving, feedback }) {
  return (
    <div className="card card-pad" style={{ display: 'grid', gap: 12 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bell size={18} color="var(--primary)" />
          <h3 style={{ margin: 0, fontSize: '1.08rem' }}>Email Trip Reminders</h3>
        </div>
        <span className={`badge ${emailConfigured ? 'badge-success' : 'badge-warning'}`}>
          {emailConfigured ? 'SMTP Ready' : 'SMTP Not Configured'}
        </span>
      </div>

      <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
        Receive a confirmation summary and pre-departure reminder at{' '}
        <strong>{user?.email || 'your verified account email'}</strong>. Reminders are only sent with your explicit permission.
      </p>

      <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.88rem', cursor: 'pointer' }}>
        <input
          type="checkbox"
          checked={Boolean(emailReminders.consentGiven)}
          onChange={(e) =>
            onChange({
              ...emailReminders,
              consentGiven: e.target.checked,
              enabled: e.target.checked ? emailReminders.enabled : false,
            })
          }
          style={{ marginTop: 3 }}
        />
        <span>I give permission for DreamMap to send trip confirmation and departure reminder emails to my account email.</span>
      </label>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.88rem' }}>
          <input
            type="checkbox"
            disabled={!emailReminders.consentGiven}
            checked={Boolean(emailReminders.enabled && emailReminders.consentGiven)}
            onChange={(e) => onChange({ ...emailReminders, enabled: e.target.checked })}
          />
          <span>Enable reminders</span>
        </label>

        <select
          className="select"
          style={{ width: 'auto' }}
          disabled={!emailReminders.enabled || !emailReminders.consentGiven}
          value={emailReminders.remindDaysBefore || 3}
          onChange={(e) => onChange({ ...emailReminders, remindDaysBefore: Number(e.target.value) })}
        >
          <option value={1}>1 day before departure</option>
          <option value={3}>3 days before departure</option>
          <option value={7}>7 days before departure</option>
        </select>

        {onSaveSettings && (
          <button
            type="button"
            className="btn btn-outline btn-sm"
            disabled={saving || (emailReminders.enabled && !emailReminders.consentGiven)}
            onClick={onSaveSettings}
          >
            {saving ? 'Updating...' : 'Update Reminder Preference'}
          </button>
        )}
      </div>

      {!emailConfigured && (
        <div style={{ display: 'flex', gap: 8, padding: '10px 12px', borderRadius: 8, background: 'var(--warning-soft)', color: 'var(--warning)', fontSize: '0.82rem' }}>
          <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>
            SMTP is not configured on the server yet. Configure <code>SMTP_HOST</code>, <code>SMTP_PORT</code>, <code>SMTP_USER</code>, <code>SMTP_PASS</code>, and <code>SMTP_FROM</code> in <code>.env</code> to send real emails.
          </span>
        </div>
      )}

      {feedback && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.84rem', color: 'var(--primary)' }}>
          <CheckCircle2 size={15} />
          <span>{feedback}</span>
        </div>
      )}
    </div>
  );
}
