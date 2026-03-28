import { SYSTEM_PROMPT, buildUserPrompt } from '../constants.js';

export async function generateSummary(formData, githubToken) {
  const userPrompt = buildUserPrompt(formData);

  const response = await fetch('https://models.inference.ai.azure.com/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${githubToken}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      temperature: 0.4,
      max_tokens: 1400,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt },
      ],
    }),
  });

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new Error('INVALID_TOKEN');
    }
    throw new Error(`API_ERROR:${response.status}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
