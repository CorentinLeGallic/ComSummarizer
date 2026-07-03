const GET_COMMENT_NODE_FROM_TRANSLATE_BUTTON = {
  youtube: getYouTubeCommentNodeFromTranslateButton,
  reddit: getRedditCommentNodeFromTranslateButton,
};

async function addTranslation(
  newCommentNode,
  newCommentData,
  languageDetector,
) {
  // 1. Determine the comment language

  const commentText = newCommentData.text;

  const languageDetectionResults = await languageDetector.detect(commentText);
  const commentLanguage = languageDetectionResults[0].detectedLanguage;

  newCommentData.language = commentLanguage;

  if (commentLanguage == USER_LANGUAGE_SHORT) return;

  // 2. Add the "Translate" button

  renderTranslateButton(newCommentNode);
}

async function getCommentNodeFromTranslateButton(translateButton) {
  return GET_COMMENT_NODE_FROM_TRANSLATE_BUTTON[SITE](translateButton);
}

function getYouTubeCommentNodeFromTranslateButton(translateButton) {
  const commentNode = translateButton
    .closest("ytd-comment-thread-renderer")
    .querySelector("#content ytd-expander yt-attributed-string span");
  return commentNode;
}

function getRedditCommentNodeFromTranslateButton(translateButton) {
  const commentNode = translateButton
    .closest("shreddit-comment")
    .querySelector("[slot='comment']");
  return commentNode;
}
