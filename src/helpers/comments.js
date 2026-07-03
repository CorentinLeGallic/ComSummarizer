const COMMENTS_SELECTORS = {
  youtube: "ytd-expander #content yt-attributed-string span",
  reddit: "shreddit-comment [slot='comment']",
};

const GET_RELEVANCE = {
  youtube: getYouTubeCommentLikeCount,
  reddit: getRedditCommentUpVoteCount,
};

const IS_REPLY = {
  youtube: isYouTubeReply,
  reddit: isRedditReply,
};

const SHOULD_TRIGGER_COMMENTS_UPDATE = {
  youtube: shouldTriggerYouTubeCommentsUpdate,
  reddit: shouldTriggerRedditCommentsUpdate,
};

function getComments() {
  const commentNodes = document.querySelectorAll(COMMENTS_SELECTORS[SITE]);

  const comments = new Map();

  for (const _commentNode of commentNodes) {
    const commentText = getCommentText(_commentNode);

    if (!commentText) continue;

    const commentRelevance = getRelevance(_commentNode);
    const isCommentReply = isReply(_commentNode);

    comments.set(_commentNode, {
      text: commentText,
      relevance: commentRelevance,
      isReply: isCommentReply,
    });
  }

  return comments;
}

function updateComments(comments, languageDetector) {
  const newComments = getComments();

  for (commentNode of newComments.keys()) {
    if (comments.has(commentNode)) continue;

    const commentData = newComments.get(commentNode);

    comments.set(commentNode, commentData);

    addTranslation(commentNode, commentData, languageDetector);
  }
}

function shouldTriggerCommentsUpdate(event) {
  return SHOULD_TRIGGER_COMMENTS_UPDATE[SITE](event);
}

function shouldTriggerYouTubeCommentsUpdate(event) {
  const shouldTriggerUpdate =
    event.target.matches(
      "ytd-button-renderer.ytd-comment-replies-renderer *",
    ) ||
    event.target.matches(
      "ytd-button-renderer.ytd-continuation-item-renderer *",
    );
  return shouldTriggerUpdate;
}

function shouldTriggerRedditCommentsUpdate(event) {
  const shouldTriggerUpdate = event.target.matches(
    "#comment-children > faceplate-partial *",
  );
  return shouldTriggerUpdate;
}

function getCommentText(commentNode) {
  return commentNode.textContent.replace(/[\n\s]+/g, " ").trim();
}

function isReply(commentNode) {
  return IS_REPLY[SITE](commentNode);
}

function isYouTubeReply(commentNode) {
  return commentNode.matches("#replies span");
}

function isRedditReply(commentNode) {
  return commentNode.matches("#comment-children [slot='comment']");
}

function getRelevance(commentNode) {
  return GET_RELEVANCE[SITE](commentNode);
}

function getYouTubeCommentLikeCount(commentNode) {
  const likesNode = commentNode
    .closest("ytd-expander")
    .parentElement.querySelector("#vote-count-middle");
  const likesString = likesNode?.textContent ?? 0;
  const likesCount = parseInt(likesString);

  return isNaN(likesCount) ? 0 : likesCount;
}

function getRedditCommentUpVoteCount(commentNode) {
  const upVotesNode = commentNode
    .closest("shreddit-comment")
    .querySelector("faceplate number");
  const upVotesString = upVotesNode?.textContent ?? 0;
  const upVotesCount = parseInt(upVotesString);

  return isNaN(upVotesCount) ? 0 : upVotesCount;
}

function getMostRelevantComments(comments, quantity) {
  const sortedComments = Array.from(comments.values())
    .filter((_commentData) => !_commentData.isReply)
    .sort((a, b) => b.relevance - a.relevance);

  return sortedComments.slice(0, quantity).map((_comment) => _comment.text);
}