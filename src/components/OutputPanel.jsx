import React, { useState } from 'react';
import { Copy, Check, FileText, AlertCircle } from 'lucide-react';
import { SECTION_CONFIG, parseOutput } from '../constants.js';
import styles from './OutputPanel.module.css';

function SectionCard({ sectionKey, content }) {
  const config = SECTION_CONFIG[sectionKey];
  if (!config || !content) return null;

  const isNextSteps = sectionKey === 'NEXT_STEPS';
  const lines = content.split('\n').filter(l => l.trim());

  return (
    <div className={styles.sectionCard} style={{ '--accent': config.color, '--accent-bg': config.bg }}>
      <div className={styles.sectionHeader}>
        <span className={styles.sectionIcon}>{config.icon}</span>
        <span className={styles.sectionLabel}>{config.label}</span>
      </div>
      <div className={styles.sectionContent}>
        {isNextSteps ? (
          <ul className={styles.bulletList}>
            {lines.map((line, i) => (
              <li key={i}>{line.replace(/^[-•*]\s*/, '')}</li>
            ))}
          </ul>
        ) : (
          lines.map((line, i) => (
            <p key={i}>{line}</p>
          ))
        )}
      </div>
    </div>
  );
}

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
      <div className={`${styles.skeletonLine} skeleton`} style={{ width: '40%', height: '14px', marginBottom: '12px' }} />
      <div className={`${styles.skeletonLine} skeleton`} style={{ width: '100%', height: '10px', marginBottom: '8px' }} />
      <div className={`${styles.skeletonLine} skeleton`} style={{ width: '85%', height: '10px', marginBottom: '8px' }} />
      <div className={`${styles.skeletonLine} skeleton`} style={{ width: '92%', height: '10px' }} />
    </div>
  );
}

export default function OutputPanel({ output, loading, error, formData }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sections = output ? parseOutput(output) : null;

  return (
    <div className={styles.panel}>
      {/* Header */}
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>Patient Summary</h2>
        {formData && !loading && (
          <div className={styles.headerRight}>
            <div className={styles.tags}>
              {formData.diagnosis && (
                <span className={styles.tag}>{formData.diagnosis.slice(0, 24)}{formData.diagnosis.length > 24 ? '…' : ''}</span>
              )}
              {formData.age && (
                <span className={styles.tag}>{formData.age}y {formData.gender}</span>
              )}
              {formData.language && formData.language !== 'English' && (
                <span className={styles.tagAccent}>{formData.language}</span>
              )}
            </div>
            {output && (
              <button className={styles.copyBtn} onClick={handleCopy}>
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            )}
          </div>
        )}
      </div>

      {/* Content */}
      <div className={styles.content}>
        {/* Error state */}
        {error && !loading && (
          <div className={styles.errorBox}>
            <AlertCircle size={20} />
            <div>
              <p className={styles.errorTitle}>Generation Failed</p>
              <p className={styles.errorMsg}>{error}</p>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className={styles.skeletons}>
            {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
          </div>
        )}

        {/* Output sections */}
        {!loading && sections && (
          <div className={styles.sections}>
            {Object.keys(SECTION_CONFIG).map(key => (
              <SectionCard key={key} sectionKey={key} content={sections[key]} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && !sections && !error && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <FileText size={36} strokeWidth={1} />
            </div>
            <p className={styles.emptyTitle}>No summary yet</p>
            <p className={styles.emptyHint}>Fill in the patient details on the left and click <strong>Generate Patient Summary</strong> to get started.</p>
          </div>
        )}
      </div>
    </div>
  );
}
