import React, { useState } from 'react';
import { Eye, EyeOff, Stethoscope } from 'lucide-react';
import styles from './SettingsScreen.module.css';

export default function SettingsScreen({ onSave }) {
  const [token, setToken] = useState('');
  const [showToken, setShowToken] = useState(false);
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!token.trim()) {
      setError('Please enter your GitHub Token.');
      return;
    }
    localStorage.setItem('medinote_token', token.trim());
    onSave(token.trim());
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.card}>
        <div className={styles.logo}>
          <div className={styles.logoIcon}>
            <Stethoscope size={28} strokeWidth={1.5} />
          </div>
          <div>
            <h1 className={styles.title}>MediNote</h1>
            <p className={styles.subtitle}>Patient Communication Assistant</p>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.form}>
          <p className={styles.intro}>
            Enter your GitHub Token to get started. Your token is used to access the AI model and is never stored externally.
          </p>

          <div className={styles.field}>
            <label className={styles.label}>GitHub Token</label>
            <div className={styles.inputWrapper}>
              <input
                type={showToken ? 'text' : 'password'}
                className={styles.input}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                value={token}
                onChange={(e) => { setToken(e.target.value); setError(''); }}
                onKeyDown={(e) => e.key === 'Enter' && handleSave()}
              />
              <button
                className={styles.toggleBtn}
                onClick={() => setShowToken(!showToken)}
                type="button"
                aria-label="Toggle token visibility"
              >
                {showToken ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            {error && <p className={styles.error}>{error}</p>}
          </div>

          <button className={styles.saveBtn} onClick={handleSave}>
            Save & Continue
          </button>

          <p className={styles.note}>
            🔒 Your token is stored locally in your browser and never shared.
          </p>
        </div>
      </div>
    </div>
  );
}
