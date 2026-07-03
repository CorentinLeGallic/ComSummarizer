const COMMENTS_SELECTORS = {
  youtube: "ytd-expander #content:not(#replies ytd-expander #content)",
  reddit: "shreddit-comment p:not(#comment-children p)",
};

const GET_RELEVANTE = {
  youtube: getYouTubeCommentLikeCount,
  reddit: getRedditCommentUpVoteCount,
};

function getComments() {
  const commentNodes = document.querySelectorAll(COMMENTS_SELECTORS[SITE]);

  const comments = new Map();

  for (const _commentNode of commentNodes) {
    const commentText = getCommentText(_commentNode);

    if (!commentText) continue;

    const commentRelevance = GET_RELEVANTE[SITE](_commentNode);

    comments.set(_commentNode, {
      text: commentText,
      relevance: commentRelevance, 
    });
  }
  
  return comments;
}

function getCommentText(commentNode) {
  return commentNode.textContent.replace(/[\n\s]+/g, " ").trim();
}

function getYouTubeCommentLikeCount(commentNode) {
  const likesNode = commentNode.closest("ytd-expander").parentElement.querySelector("#vote-count-middle");
  const likesString = likesNode?.textContent ?? 0;
  const likesCount = parseInt(likesString);

  return isNaN(likesCount) ? 0 : likesCount;
}

function getRedditCommentUpVoteCount(commentNode) {
  const upVotesNode = commentNode.closest("shreddit-comment").querySelector("faceplate number");
  const upVotesString = upVotesNode?.textContent ?? 0;
  const upVotesCount = parseInt(upVotesString);

  return isNaN(upVotesCount) ? 0 : upVotesCount;
}

function getMostRelevantComments(comments, quantity) {
  const sortedComments = Array.from(comments.values()).sort((a, b) => b.relevance - a.relevance);
  return sortedComments.slice(0, quantity).map(_comment => _comment.text);
}