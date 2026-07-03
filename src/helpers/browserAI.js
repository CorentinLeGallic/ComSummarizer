async function getLanguageDetector() {
  if (!("LanguageDetector" in self)) throw new Error("LanguageDetector API is not supported");

  const languageDetectorAvailability = await self.LanguageDetector.availability();

  if (languageDetectorAvailability === "unavailable") throw new Error("LanguageDetector API is unavailable");

  return await self.LanguageDetector.create();
}

async function getSummarizer() {
  if (!("Summarizer" in self)) throw new Error("Summarizer API is not supported");

  const summarizerAvailability = await self.Summarizer.availability();

  if (summarizerAvailability === "unavailable") throw new Error("Summarizer API is unavailable");

  const summarizerContext = `A collective, aggregated synthesis of community opinions, trends, and key sentiments extracted from social media comments, written in ${USER_LANGUAGE}.`;

  return await self.Summarizer.create({
    outputLanguage: USER_LANGUAGE,
    sharedContext: summarizerContext,
    format: "plain-text",
    type: "tldr",
    preference: "speed",
  });
}

async function getTranslator(sourceLanguage, targetLanguage) {
  if (!("Translator" in self)) throw new Error("Translator API is not supported");

  const translatorAvailability = await self.Translator.availability({
    sourceLanguage,
    targetLanguage,
  });

  if (translatorAvailability === "unavailable") throw new Error("Translator API is unavailable");

  return await self.Translator.create({
    sourceLanguage,
    targetLanguage,
  });
}