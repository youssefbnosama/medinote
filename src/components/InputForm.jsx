import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import styles from './InputForm.module.css';

const INITIAL_FORM = {
  diagnosis: '',
  medications: '',
  age: '',
  gender: 'Male',
  followUpDate: '',
  testsOrdered: '',
  comorbidities: '',
  education: 'Medium',
  language: 'English',
  notes: '',
};

export default function InputForm({ onGenerate, loading }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const set = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors(prev => ({ ...prev, [key]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.diagnosis.trim()) errs.diagnosis = 'Diagnosis is required.';
    if (!form.medications.trim()) errs.medications = 'Medications are required.';
    return errs;
  };

  const handleSubmit = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onGenerate(form);
  };

  return (
    <div className={styles.form}>
      <h2 className={styles.formTitle}>Patient Information</h2>

      {/* Diagnosis */}
      <div className={styles.field}>
        <label className={styles.label}>
          Diagnosis / Condition <span className={styles.required}>*</span>
        </label>
        <input
          className={`${styles.input} ${errors.diagnosis ? styles.inputError : ''}`}
          type="text"
          placeholder="e.g. Type 2 Diabetes, Hypertension..."
          value={form.diagnosis}
          onChange={e => set('diagnosis', e.target.value)}
        />
        {errors.diagnosis && <p className={styles.errorMsg}>{errors.diagnosis}</p>}
      </div>

      {/* Medications */}
      <div className={styles.field}>
        <label className={styles.label}>
          Medications <span className={styles.required}>*</span>
        </label>
        <textarea
          className={`${styles.textarea} ${errors.medications ? styles.inputError : ''}`}
          placeholder="e.g. Metformin 500mg twice daily with meals / Amlodipine 5mg once daily"
          value={form.medications}
          onChange={e => set('medications', e.target.value)}
          rows={3}
        />
        <p className={styles.hint}>Include name, dose, and timing for each medication</p>
        {errors.medications && <p className={styles.errorMsg}>{errors.medications}</p>}
      </div>

      {/* Age + Gender */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Patient Age</label>
          <input
            className={styles.input}
            type="number"
            placeholder="e.g. 54"
            min="0"
            max="120"
            value={form.age}
            onChange={e => set('age', e.target.value)}
          />
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Gender</label>
          <select className={styles.select} value={form.gender} onChange={e => set('gender', e.target.value)}>
            <option>Male</option>
            <option>Female</option>
          </select>
        </div>
      </div>

      {/* Follow-up Date */}
      <div className={styles.field}>
        <label className={styles.label}>Next Appointment <span className={styles.optional}>(optional)</span></label>
        <input
          className={styles.input}
          type="date"
          value={form.followUpDate}
          onChange={e => set('followUpDate', e.target.value)}
        />
      </div>

      {/* Tests Ordered */}
      <div className={styles.field}>
        <label className={styles.label}>Tests Ordered <span className={styles.optional}>(optional)</span></label>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. HbA1c in 3 months, Lipid panel"
          value={form.testsOrdered}
          onChange={e => set('testsOrdered', e.target.value)}
        />
      </div>

      {/* Comorbidities */}
      <div className={styles.field}>
        <label className={styles.label}>Comorbidities <span className={styles.optional}>(optional)</span></label>
        <input
          className={styles.input}
          type="text"
          placeholder="e.g. Mild hypertension, CKD stage 2"
          value={form.comorbidities}
          onChange={e => set('comorbidities', e.target.value)}
        />
      </div>

      {/* Education + Language */}
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label}>Education Level</label>
          <select className={styles.select} value={form.education} onChange={e => set('education', e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <div className={styles.field}>
          <label className={styles.label}>Output Language</label>
          <select className={styles.select} value={form.language} onChange={e => set('language', e.target.value)}>
            <option>English</option>
            <option>Arabic</option>
            <option>French</option>
            <option>Spanish</option>
            <option>German</option>
          </select>
        </div>
      </div>

      {/* Additional Notes */}
      <div className={styles.field}>
        <label className={styles.label}>Additional Notes <span className={styles.optional}>(optional)</span></label>
        <textarea
          className={styles.textarea}
          placeholder="e.g. Patient is anxious about injections, lives alone, avoid alarming language"
          value={form.notes}
          onChange={e => set('notes', e.target.value)}
          rows={3}
        />
      </div>

      <button
        className={`${styles.generateBtn} ${loading ? styles.loading : ''}`}
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <>
            <Loader2 size={18} className={styles.spinner} />
            Generating...
          </>
        ) : (
          <>
            <Sparkles size={18} />
            Generate Patient Summary
          </>
        )}
      </button>
    </div>
  );
}
