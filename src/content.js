async function main() {
  const comments = await loadInitialComments();
  const mostRelevantComments = getMostRelevantComments(comments, 5);

  handleSummary(mostRelevantComments);
  handleTranslation(comments);
}

main();

async function loadInitialComments() {
  return new Promise((resolve, reject) => {
    const intervalId = setInterval(async () => {
      const comments = getComments();

      if (comments.size < 1) return;

      clearInterval(intervalId);

      setTimeout(() => {
        const allComments = getComments();
        resolve(allComments);
      }, 2000);
    }, 1000);
  });
}

async function handleSummary(comments) {
  if (comments.length < 1) return;

  let summarizer;

  try {
    summarizer = await getSummarizer();
  } catch (error) {
    window.alert("Summarizer API is not available");
    console.error(error);
    return;
  }

  const summary = await getSummary(summarizer, comments);

  renderSummary(summary);
}

async function handleTranslation(comments) {
  let languageDetector;

  try {
    languageDetector = await getLanguageDetector();
  } catch (error) {
    window.alert("Language Detector API is not available");
    console.error(error);
    return;
  }

  for ([commentNode, commentData] of comments.entries()) {
    addTranslation(commentNode, commentData, languageDetector);
  }

  document.addEventListener("scroll", () => {
    updateComments(comments, languageDetector);
  });

  document.addEventListener("click", (event) => {
    const shouldTriggerUpdate = shouldTriggerCommentsUpdate(event);
    console.log("shouldTriggerUpdate : ", shouldTriggerUpdate);
    if (shouldTriggerUpdate)
      setTimeout(() => updateComments(comments, languageDetector), 500);
  });

  document.addEventListener("click", async (event) => {
    const translateButton = event.target?.closest(".translate-button") ?? null;

    if (!translateButton) return;

    const commentNode =
      await getCommentNodeFromTranslateButton(translateButton);

    const commentData = comments.get(commentNode);

    // 2. Trranslate the comment

    let translator;

    try {
      translator = await getTranslator(commentData.language, USER_LANGUAGE);
    } catch (error) {
      window.alert("Translator API is not available");
      console.error(error);
      return;
    }

    const translatedComment = await translator.translate(commentData.text);

    commentNode.textContent = translatedComment;
    commentData.text = translatedComment;

    translateButton.remove();
  });
}