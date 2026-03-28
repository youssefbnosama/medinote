# MediNote 🩺

A web application that helps doctors quickly generate clear, patient-friendly medical summaries — ready to copy and send directly to patients.

Built with **React + Vite**, powered by **GitHub Models** (GPT-4o mini).

---

## What It Does

Doctors fill in a short form with clinical details — diagnosis, medications, comorbidities, follow-up date, and any special notes about the patient. MediNote sends this to an AI model and returns a structured, warm, plain-language summary the patient can actually understand.

The output is broken into six sections:

| Section | Content |
|---|---|
| **What Is This** | Plain-language explanation of the diagnosis |
| **Your Medications** | Each drug with dose, timing, and purpose |
| **What To Do** | Specific actionable advice |
| **What To Avoid** | Tailored to the patient's conditions |
| **Warning Signs** | When to call the doctor immediately |
| **Next Steps** | Follow-up date, tests to bring, closing note |

---

## Stack

- **React 18** + **Vite 5**
- **lucide-react** for icons
- **CSS Modules** for scoped styling
- **GitHub Models API** — `gpt-4o-mini` via `https://models.inference.ai.azure.com`

No backend. No database. Everything runs in the browser.

---

## Getting Started

### Prerequisites

- Node.js 18+
- A [GitHub Personal Access Token](https://github.com/settings/tokens) with access to GitHub Models

### Installation

```bash
git clone https://github.com/your-username/medinote.git
cd medinote
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

On first launch, you'll be asked to enter your GitHub Token. It's stored in `localStorage` and never sent anywhere except the GitHub Models API endpoint.

---

## Project Structure

```
medinote/
├── src/
│   ├── components/
│   │   ├── SettingsScreen.jsx      # First-launch token entry screen
│   │   ├── SettingsScreen.module.css
│   │   ├── InputForm.jsx           # Patient info form (left panel)
│   │   ├── InputForm.module.css
│   │   ├── OutputPanel.jsx         # Generated summary (right panel)
│   │   ├── OutputPanel.module.css
│   │   ├── SettingsModal.jsx       # Token update/clear modal
│   │   └── SettingsModal.module.css
│   ├── services/
│   │   └── api.js                  # GitHub Models API call
│   ├── constants.js                # System prompt, user prompt builder, section config
│   ├── App.jsx
│   ├── App.module.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

---

## Configuration

The app uses these API settings (hardcoded in `src/services/api.js`):

```js
model: "gpt-4o-mini"
temperature: 0.4
max_tokens: 1400
endpoint: "https://models.inference.ai.azure.com/chat/completions"
```

To change the model or parameters, edit `src/services/api.js`.

To change the system prompt or output structure, edit `src/constants.js`.

---

## Supported Output Languages

English · Arabic (Modern Standard) · French · Spanish · German

---

## Privacy

- Your GitHub Token is stored only in your browser's `localStorage`
- No patient data is stored, logged, or sent anywhere other than the GitHub Models API
- No backend server involved

---

## Limitations

- This tool generates AI-assisted summaries. Always review the output before sending to a patient.
- The model will not invent clinical information — it only works with what the doctor provides.
- Accuracy depends on the clarity and completeness of the input.

---

## License

MIT