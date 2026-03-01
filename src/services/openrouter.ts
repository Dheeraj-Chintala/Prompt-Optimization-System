// import { MODELS } from '../lib/constants';
// import type { PromptCategory, GenerationResult, ImageAnalysis } from '../types';
// import { getSystemInstructionForCategory } from './promptTemplates';

// const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
// const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

// /* ============================= */
// /* ===== TEXT PROMPT ENGINE ==== */
// /* ============================= */

// export async function generateOptimizedPrompt(
//   rawInput: string,
//   category: PromptCategory
// ): Promise<GenerationResult> {
//   if (!OPENROUTER_API_KEY) {
//     return {
//       prompt: '',
//       error: 'OpenRouter API key is missing.',
//     };
//   }

//   const systemInstruction = getSystemInstructionForCategory(category);

//   try {
//     const response = await fetch(OPENROUTER_URL, {
//       method: 'POST',
//       headers: {
//         Authorization: `Bearer ${OPENROUTER_API_KEY}`,
//         'Content-Type': 'application/json',
//         'HTTP-Referer': window.location.origin,
//         'X-Title': 'Prompt Optimization System',
//       },
//       body: JSON.stringify({
//         model: MODELS.text,
//         messages: [
//           { role: 'system', content: systemInstruction },
//           {
//             role: 'user',
//             content: `Here is my raw input:\n\n${rawInput}\n\nGenerate a highly optimized, professional-grade prompt.`,
//           },
//         ],
//         temperature: 0.7,
//         max_tokens: 1000,
//       }),
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       throw new Error(`OpenRouter Error: ${errorText}`);
//     }

//     const data = await response.json();
//     const prompt = data?.choices?.[0]?.message?.content?.trim();

//     if (!prompt) {
//       throw new Error('Model returned empty response.');
//     }

//     return { prompt };
//   } catch (error) {
//     console.error('generateOptimizedPrompt error:', error);
//     return {
//       prompt: '',
//       error:
//         error instanceof Error
//           ? error.message
//           : 'Unexpected error during generation.',
//     };
//   }
// }

// /* ===================================== */
// /* ===== IMAGE ANALYSIS ENGINE ========= */
// /* ===================================== */

// export async function analyzeImageAndGeneratePrompt(
//   base64Image: string
// ): Promise<{ result: ImageAnalysis | null; error?: string }> {
//   if (!OPENROUTER_API_KEY) {
//     return {
//       result: null,
//       error: 'OpenRouter API key is missing.',
//     };
//   }

//   try {
//     const systemPrompt = `
// You are a professional AI image analyst and advanced prompt engineer.

// Return ONLY valid minified JSON.
// No markdown.
// No explanations.

// Schema:
// {
// "scene":"",
// "lighting":"",
// "style":"",
// "composition":"",
// "mood":"",
// "reusablePrompt":""
// }

// Rules:

// - scene: Describe environment and background clearly.
// - lighting: Describe lighting physics and quality.
// - style: Describe artistic style or realism level.
// - composition: Describe camera angle, framing, subject orientation.
// - mood: Describe emotional tone.

// IMPORTANT SUBJECT RULE:

// - You MUST describe the subject’s pose, orientation, action, expression, clothing, and body positioning.
// - DO NOT include specific identity details.
// - Replace the subject noun itself with exactly "[SUBJECT]".
// - Keep pose and directional detail intact.

// IMPORTANT SUBJECT TRANSFORMATION RULE:

// - Identify the main subject (person, object, character, animal, etc.).
// - Replace ONLY the subject noun with "[SUBJECT]".
// - PRESERVE all attributes including:
//   • Clothing
//   • Accessories (masks, glasses, armor, jewelry, etc.)
//   • Hairstyle and color
//   • Pose and orientation
//   • Expression
//   • Physical stance
//   • Visible costume details
// - Do NOT remove visual characteristics.
// - Do NOT generalize the subject.
// - Only anonymize identity, not appearance.

// Example:
// Instead of:
// "A girl looking right"

// Write:
// "[SUBJECT] facing toward the right side of the frame with a calm expression"

// ReusablePrompt rules:
// - 400–700 characters
// - Cinematic, comma-separated
// - Include lens type, depth of field, lighting detail, texture realism, 8k, ultra HD
// - Replace subject noun with "[SUBJECT]"
// - must retain distinctive visual attributes exactly as seen in the image.
// Loss of costume, accessories, or styling details is considered incorrect.

// `;

//     const response = await fetch(OPENROUTER_URL, {
//       method: 'POST',
//       headers: {
//         Authorization: `Bearer ${OPENROUTER_API_KEY}`,
//         'Content-Type': 'application/json',
//         'HTTP-Referer': window.location.origin,
//         'X-Title': 'Prompt Optimization System',
//       },
//       body: JSON.stringify({
//         model: MODELS.vision, // use: openai/gpt-4o-mini
//         messages: [
//           { role: 'system', content: systemPrompt },
//           {
//             role: 'user',
//             content: [
//               {
//                 type: 'text',
//                 text: 'Analyze this image and return the JSON.',
//               },
//               {
//                 type: 'image_url',
//                 image_url: { url: base64Image },
//               },
//             ],
//           },
//         ],
//         temperature: 0.3, // lower for structured output
//         max_tokens: 1200,
//       }),
//     });

//     if (!response.ok) {
//       const errorText = await response.text();
//       throw new Error(`OpenRouter Error: ${errorText}`);
//     }

//     const data = await response.json();
//     const content = data?.choices?.[0]?.message?.content?.trim();

//     if (!content) {
//       throw new Error('Model returned empty response.');
//     }

//     /* ===== Robust JSON Extraction ===== */

//     const jsonMatch = content.match(/\{[\s\S]*\}/);

//     if (!jsonMatch) {
//       console.error('Raw model output:', content);
//       throw new Error('No valid JSON object found in response.');
//     }

//     const cleanJson = jsonMatch[0];

//     let parsed: ImageAnalysis;

//     try {
//       parsed = JSON.parse(cleanJson);
//     } catch (err) {
//       console.error('Invalid JSON returned:', cleanJson);
//       throw new Error('Model returned malformed JSON.');
//     }

//     /* ===== Basic Validation ===== */

//     if (!parsed.reusablePrompt?.includes('[SUBJECT]')) {
//       throw new Error(
//         'Reusable prompt does not contain required [SUBJECT] placeholder.'
//       );
//     }

//     return { result: parsed };
//   } catch (error) {
//     console.error('analyzeImageAndGeneratePrompt error:', error);
//     return {
//       result: null,
//       error:
//         error instanceof Error
//           ? error.message
//           : 'Unexpected error during image analysis.',
//     };
//   }
// }
import { MODELS } from '../lib/constants';
import type { PromptCategory, GenerationResult, ImageAnalysis } from '../types';

const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions';

/* ===================================================== */
/* ================= BASE SYSTEM ROLE ================== */
/* ===================================================== */

const BASE_SYSTEM_ROLE = `
You are an elite AI prompt engineer.

Your job is to transform raw user input into a professional-grade AI prompt.

CRITICAL RULES:
- You DO NOT answer the user's topic.
- You DO NOT explain anything.
- You DO NOT add markdown.
- You ONLY output the optimized prompt.
- If you answer the topic directly, you fail.

Return only the final optimized prompt text.
`;

/* ===================================================== */
/* ================= TEXT PROMPT ENGINE ================= */
/* ===================================================== */

export async function generateOptimizedPrompt(
  rawInput: string,
  category: PromptCategory
): Promise<GenerationResult> {
  if (!OPENROUTER_API_KEY) {
    return { prompt: '', error: 'OpenRouter API key is missing.' };
  }

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Prompt Optimization System',
      },
      body: JSON.stringify({
        model: MODELS.text,
        messages: [
          {
            role: 'system',
            content: BASE_SYSTEM_ROLE,
          },
          {
            role: 'user',
            content: `
CATEGORY: ${category}

RAW INPUT:
${rawInput}

Transform the above into a highly structured, expert-level AI prompt tailored specifically for the given category.

Remember:
- Do NOT answer the topic.
- Output ONLY the optimized prompt.
`,
          },
        ],
        temperature: 0.6,
        max_tokens: 1200,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter Error: ${errorText}`);
    }

    const data = await response.json();
    const prompt = data?.choices?.[0]?.message?.content?.trim();

    if (!prompt) {
      throw new Error('Model returned empty response.');
    }

    return { prompt };
  } catch (error) {
    console.error('generateOptimizedPrompt error:', error);
    return {
      prompt: '',
      error:
        error instanceof Error
          ? error.message
          : 'Unexpected error during generation.',
    };
  }
}

/* ===================================================== */
/* ================= IMAGE ANALYSIS ENGINE ============== */
/* ===================================================== */

export async function analyzeImageAndGeneratePrompt(
  base64Image: string
): Promise<{ result: ImageAnalysis | null; error?: string }> {
  if (!OPENROUTER_API_KEY) {
    return {
      result: null,
      error: 'OpenRouter API key is missing.',
    };
  }

  const VISION_SYSTEM_ROLE = `
You are a professional AI image analyst and cinematic prompt engineer.

Return ONLY valid minified JSON.

Schema:
{
"scene":"",
"lighting":"",
"style":"",
"composition":"",
"mood":"",
"reusablePrompt":""
}

Rules:
- Replace the main subject noun with "[SUBJECT]"
- Preserve pose, clothing, orientation, expression, and accessories
- reusablePrompt must be 400–700 characters
- Cinematic, comma-separated
- Include lens type, depth of field, lighting physics, texture realism, 8k, ultra HD
- No markdown
- No explanation
`;

  try {
    const response = await fetch(OPENROUTER_URL, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': window.location.origin,
        'X-Title': 'Prompt Optimization System',
      },
      body: JSON.stringify({
        model: MODELS.vision,
        response_format: { type: 'json_object' }, // 🔥 forces valid JSON
        messages: [
          {
            role: 'system',
            content: VISION_SYSTEM_ROLE,
          },
          {
            role: 'user',
            content: [
              {
                type: 'text',
                text: 'Analyze this image and return the JSON.',
              },
              {
                type: 'image_url',
                image_url: { url: base64Image },
              },
            ],
          },
        ],
        temperature: 0.2,
        max_tokens: 1200,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`OpenRouter Error: ${errorText}`);
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;

    if (!content) {
      throw new Error('Model returned empty response.');
    }

    let parsed: ImageAnalysis;

    try {
      parsed = JSON.parse(content);
    } catch {
      throw new Error('Model returned malformed JSON.');
    }

    if (!parsed.reusablePrompt?.includes('[SUBJECT]')) {
      throw new Error(
        'Reusable prompt does not contain required [SUBJECT] placeholder.'
      );
    }

    return { result: parsed };
  } catch (error) {
    console.error('analyzeImageAndGeneratePrompt error:', error);
    return {
      result: null,
      error:
        error instanceof Error
          ? error.message
          : 'Unexpected error during image analysis.',
    };
  }
}