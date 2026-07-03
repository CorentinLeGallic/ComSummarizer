const INJECT_TRANSLATE_BUTTON = {
  youtube: injectYouTubeTranslateButton,
  reddit: injectRedditTranslateButton,
};

const GET_EXISTING_TRANSLATE_BUTTON = {
  youtube: getExistingYouTubeTranslateButton,
  reddit: getExistingRedditTranslateButton,
};

function renderTranslateButton(commentNode) {
  const existingTranslateButton = getExistingTranslateButton(commentNode);
  if (existingTranslateButton) existingTranslateButton.remove();

  const newTranslateButton = generateTranslateButtonElement(commentNode);

  INJECT_TRANSLATE_BUTTON[SITE](newTranslateButton, commentNode);
}

function getExistingTranslateButton(commentNode) {
  return GET_EXISTING_TRANSLATE_BUTTON[SITE](commentNode);
}

function getExistingYouTubeTranslateButton(commentNode) {
  const translateButton = commentNode.closest("ytd-expander").parentElement.querySelector("ytd-comment-engagement-bar > #toolbar > .translate-button");
  return translateButton;
}

function getExistingRedditTranslateButton(commentNode) {
  const translateButton = commentNode.closest("shreddit-comment").querySelector("shreddit-comment-action-row > #translate-button") ?? commentNode.closest("shreddit-comment").querySelector("action-row > .translate-button");
  return translateButton;
}

function generateTranslateButtonElement(commentNode) {
  const translateButton = document.createElement("button");
  translateButton.classList.add(SITE);
  translateButton.classList.add("translate-button");
  translateButton.textContent = getTranslateButtonText();

  return translateButton;
}

function getTranslateButtonText() {
  return TRANSLATE_BUTTON_TEXT[USER_LANGUAGE_SHORT];
}

function injectYouTubeTranslateButton(translateButtonElement, commentNode) {
  const translateButtonParent = commentNode.closest("ytd-expander").parentElement.querySelector("ytd-comment-engagement-bar > #toolbar");
  translateButtonParent.appendChild(translateButtonElement);
}

function injectRedditTranslateButton(translateButtonElement, commentNode) {
  setTimeout(() => {
    const translateButtonParent = commentNode.closest("shreddit-comment").querySelector("shreddit-comment-action-row") ?? commentNode.closest("shreddit-comment").querySelector("[slot='actionRow']");
    translateButtonParent.appendChild(translateButtonElement);
  }, 1000);
}