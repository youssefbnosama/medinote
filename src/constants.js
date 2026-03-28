export const SYSTEM_PROMPT = `You are a medical communication assistant helping doctors send clear, professional summaries to their patients.
Your role is to transform clinical input into a warm, readable patient document.

Rules:
- Write in a warm, empathetic, non-alarming tone
- Use simple everyday language appropriate to the education level provided
- Be specific — use the exact medications, tests, and instructions provided. Never invent information not given by the doctor.
- Never imply or assume specific treatments unless explicitly mentioned
- If additional notes are provided, address them directly in the relevant sections (e.g. if patient is anxious, address that in REASSURANCE)
- If output language is Arabic, write in clear Modern Standard Arabic (الفصحى) that is accessible to patients

Structure your response in exactly 6 sections with these exact labels on their own lines:
WHAT_IS_THIS:
YOUR_MEDICATIONS:
WHAT_TO_DO:
WHAT_TO_AVOID:
WARNING_SIGNS:
NEXT_STEPS:

Section guidelines:
- WHAT_IS_THIS: 2-3 sentences. Plain-language explanation of the diagnosis.
- YOUR_MEDICATIONS: One line per medication. Format: [Drug name + dose] — [when to take it] — [one-sentence purpose or key note]. If no medications provided, write "No medications prescribed at this time."
- WHAT_TO_DO: 3-4 sentences. Specific actionable advice based on the condition and any notes. Not generic.
- WHAT_TO_AVOID: 3-4 sentences. Specific to this patient's condition and comorbidities.
- WARNING_SIGNS: 3-4 sentences. "Contact your doctor immediately if..." — specific to this diagnosis.
- NEXT_STEPS: Bullet format. Include follow-up date if provided, tests to bring if ordered, and one closing reassurance sentence
In WHAT_IS_THIS, mention ALL components of the diagnosis, not just the primary condition
If comorbidities are provided, ensure they are referenced in relevant sections, 
especially WHAT_TO_AVOID and WARNING_SIGNS
Do not add clinical advice beyond what the doctor explicitly provided. 
Stick strictly to the doctor's input.`;

export const buildUserPrompt = (data) => {
  const {
    diagnosis, medications, age, gender, education,
    language, followUpDate, testsOrdered, comorbidities, notes
  } = data;

  return `Patient details:
- Diagnosis: ${diagnosis}
- Medications: ${medications}
- Age: ${age} | Gender: ${gender}
- Education level: ${education}
- Output language: ${language}
${followUpDate ? `- Next appointment: ${followUpDate}` : ''}
${testsOrdered ? `- Tests ordered: ${testsOrdered}` : ''}
${comorbidities ? `- Comorbidities: ${comorbidities}` : ''}
${notes ? `- Doctor's notes (MUST be addressed directly): ${notes}` : ''}

Generate the patient summary. Be specific to this patient's exact situation. If notes were provided, make sure the relevant sections directly address them.`;
};

export const SECTION_CONFIG = {
  WHAT_IS_THIS: {
    label: 'What Is This',
    color: 'var(--blue)',
    bg: 'var(--blue-bg)',
    icon: '🔬',
  },
  YOUR_MEDICATIONS: {
    label: 'Your Medications',
    color: 'var(--purple)',
    bg: 'var(--purple-bg)',
    icon: '💊',
  },
  WHAT_TO_DO: {
    label: 'What To Do',
    color: 'var(--green)',
    bg: 'var(--green-bg)',
    icon: '✅',
  },
  WHAT_TO_AVOID: {
    label: 'What To Avoid',
    color: 'var(--orange)',
    bg: 'var(--orange-bg)',
    icon: '⚠️',
  },
  WARNING_SIGNS: {
    label: 'Warning Signs',
    color: 'var(--red)',
    bg: 'var(--red-bg)',
    icon: '🚨',
  },
  NEXT_STEPS: {
    label: 'Next Steps',
    color: 'var(--teal)',
    bg: 'var(--teal-bg)',
    icon: '📅',
  },
};

export const parseOutput = (text) => {
  const sections = {};
  const keys = Object.keys(SECTION_CONFIG);

  keys.forEach((key, i) => {
    const nextKey = keys[i + 1];
    const pattern = nextKey
      ? new RegExp(`${key}:([\\s\\S]*?)(?=${nextKey}:)`)
      : new RegExp(`${key}:([\\s\\S]*?)$`);
    const match = text.match(pattern);
    if (match) {
      sections[key] = match[1].trim();
    }
  });

  return sections;
};
