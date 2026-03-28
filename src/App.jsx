import React, { useState, useEffect } from 'react';
import { Settings, Stethoscope } from 'lucide-react';
import SettingsScreen from './components/SettingsScreen.jsx';
import InputForm from './components/InputForm.jsx';
import OutputPanel from './components/OutputPanel.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import { generateSummary } from './services/api.js';
import styles from './App.module.css';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('medinote_token') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState(null);
  const [error, setError] = useState('');
  const [lastFormData, setLastFormData] = useState(null);

  // Show settings screen if no token
  if (!token) {
    return <SettingsScreen onSave={(t) => setToken(t)} />;
  }

  const handleGenerate = async (formData) => {
    setLoading(true);
    setError('');
    setOutput(null);
    setLastFormData(formData);

    try {
      const result = await generateSummary(formData, token);
      setOutput(result);
    } catch (err) {
      if (err.message === 'INVALID_TOKEN') {
        setError('Invalid or missing GitHub Token. Please check Settings (gear icon, top right).');
      } else {
        setError(`Something went wrong: ${err.message}. Please try again.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClearToken = () => {
    setToken('');
    setOutput(null);
    setError('');
    setLastFormData(null);
  };

  return (
    <div className={styles.app}>
      {/* Top Nav */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brand}>
            <div className={styles.brandIcon}>
              <Stethoscope size={20} strokeWidth={1.5} />
            </div>
            <span className={styles.brandName}>MediNote</span>
          </div>
          <button
            className={styles.settingsBtn}
            onClick={() => setShowSettings(true)}
            aria-label="Settings"
          >
            <Settings size={18} strokeWidth={1.5} />
          </button>
        </div>
      </header>

      {/* Main */}
      <main className={styles.main}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <InputForm onGenerate={handleGenerate} loading={loading} />
          </div>
          <div className={styles.right}>
            <OutputPanel
              output={output}
              loading={loading}
              error={error}
              formData={lastFormData}
            />
          </div>
        </div>
      </main>

      {/* Settings Modal */}
      {showSettings && (
        <SettingsModal
          currentToken={token}
          onSave={(t) => setToken(t)}
          onClear={handleClearToken}
          onClose={() => setShowSettings(false)}
        />
      )}
    </div>
  );
}
