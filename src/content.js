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
    console.error(error);
    return;
  }
  
  for ([commentNode, commentData] of comments.entries()) {
    addTranslation(commentNode, commentData, languageDetector);
  }

  document.addEventListener("scroll", () => {
    const newComments = getComments();

    for (commentNode of newComments.keys()) {
      if (comments.has(commentNode)) continue;

      const commentData = newComments.get(commentNode);

      comments.set(commentNode, commentData);

      addTranslation(commentNode, commentData, languageDetector);
    }
  });
}