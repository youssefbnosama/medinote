import React, { useState } from 'react';
import { X, Eye, EyeOff, Trash2 } from 'lucide-react';
import styles from './SettingsModal.module.css';

export default function SettingsModal({ currentToken, onSave, onClear, onClose }) {
  const [token, setToken] = useState(currentToken || '');
  const [showToken, setShowToken] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!token.trim()) return;
    localStorage.setItem('medinote_token', token.trim());
    onSave(token.trim());
    setSaved(true);
    setTimeout(() => { setSaved(false); onClose(); }, 1000);
  };

  const handleClear = () => {
    localStorage.removeItem('medinote_token');
    onClear();
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>
        <div className={styles.header}>
          <h3 className={styles.title}>Settings</h3>
          <button className={styles.closeBtn} onClick={onClose}><X size={18} /></button>
        </div>

        <div className={styles.body}>
          <div className={styles.field}>
            <label className={styles.label}>GitHub Token</label>
            <div className={styles.inputWrapper}>
              <input
                type={showToken ? 'text' : 'password'}
                className={styles.input}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                value={token}
                onChange={e => setToken(e.target.value)}
              />
              <button className={styles.toggleBtn} onClick={() => setShowToken(!showToken)}>
                {showToken ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>
          </div>

          <div className={styles.actions}>
            <button className={styles.clearBtn} onClick={handleClear}>
              <Trash2 size={15} />
              Clear Token
            </button>
            <button className={styles.saveBtn} onClick={handleSave} disabled={!token.trim()}>
              {saved ? '✓ Saved!' : 'Update Token'}
            </button>
          </div>

          <p className={styles.note}>🔒 Your token is stored locally and never shared.</p>
        </div>
      </div>
    </div>
  );
}
