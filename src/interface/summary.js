const INJECT_SUMMARY = {
  youtube: injectYouTubeSummary,
  reddit: injectRedditSummary,
};

function renderSummary(summary) {
  const existingSummary = getExistingSummary();
  if (existingSummary) existingSummary.remove();

  const newSummary = generateSummaryElement(summary);

  INJECT_SUMMARY[SITE](newSummary);
}

function getExistingSummary() {
  return document.getElementById("summary-container");
}

function generateSummaryElement(summary) {
  const summarySection = document.createElement("div");
  summarySection.classList.add(SITE);
  summarySection.id = "summary-section";

  const summaryHeader = document.createElement("div");
  summaryHeader.classList.add(SITE);
  summaryHeader.id = "summary-header";

  const summaryTitle = document.createElement("p");
  summaryTitle.classList.add(SITE);
  summaryTitle.id = "summary-title";
  summaryTitle.textContent = getSummaryTitle();

  summaryHeader.appendChild(summaryTitle);

  const summaryBody = document.createElement("div");
  summaryBody.classList.add(SITE);
  summaryBody.id = "summary-container";

  const summaryContent = document.createElement("p");
  summaryContent.classList.add(SITE);
  summaryContent.id = "summary-content";
  summaryContent.textContent = summary;

  summaryBody.appendChild(summaryContent);

  summarySection.appendChild(summaryHeader);
  summarySection.appendChild(summaryBody);

  return summarySection;
}

function getSummaryTitle() {
  return SUMMARY_TITLES[USER_LANGUAGE_SHORT];
}

function injectYouTubeSummary(summaryElement) {
  const commentsSection = document.querySelector("ytd-comments").parentElement;
  commentsSection.before(summaryElement);
}

function injectRedditSummary(summaryElement) {
  const commentsHeader = document.querySelector("comment-body-header") ?? document.querySelector("shreddit-comment-tree").parentElement;
  commentsHeader.before(summaryElement);
}