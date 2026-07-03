
function getSummary(summarizer, comments) {
  const summarizerInput = comments.join("\n");
  return summarizer.summarize(summarizerInput);
}