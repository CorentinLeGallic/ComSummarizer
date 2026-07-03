async function addTranslation(newCommentNode, newCommentData, languageDetector) {
  // 1. Determine the comment language

  const commentText = newCommentData.text;

  const languageDetectionResults = await languageDetector.detect(commentText);
  const commentLanguage = languageDetectionResults[0].detectedLanguage;

  newCommentData.language = commentLanguage;

  if (commentLanguage == USER_LANGUAGE_SHORT) return;

  // 2. Add the "Translate" button

  renderTranslateButton(newCommentNode);

  // 2. Traduire le commentaire

  // let translator;

  // try {
  //   translator = await getTranslator(commentLanguage, USER_LANGUAGE);
  // } catch (error) {
  //   console.error(error);
  //   return;
  // }

  // const translatedComment = await translator.translate(commentText);

  // console.log("Translation : ", commentLanguage, commentText, translatedComment);
}