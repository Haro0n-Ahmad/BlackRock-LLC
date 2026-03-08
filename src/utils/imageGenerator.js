// AI Image Generator Helper
export const aiImg = (prompt, w = 600, h = 600) =>
  `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${w}&height=${h}&nologo=true&enhance=true&model=flux`;
