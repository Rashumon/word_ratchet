#!/bin/bash
# filepath: scripts/git-worktree-merge.sh

set -e


REPO_NAME="word_ratchet"

# Argument parsing
FEATURE_BRANCH="$1"
BASE_BRANCH="${2:-master}"
ACTION="$3"

if [[ -z "$FEATURE_BRANCH" ]]; then
  echo "Usage: $0 <feature-branch> [base-branch] [merge]"
  echo "  <feature-branch>: Name of the feature branch (required)"
  echo "  [base-branch]:    Name of the base branch to branch from (default: master)"
  echo "  [merge]:          Use 'merge' to merge and clean up after work is done"
  exit 1
fi

WORKTREES_DIR="../worktrees-$REPO_NAME"
# WORKTREE_PATH="$WORKTREES_DIR/$FEATURE_BRANCH"

# --------------------------------------------------------------
# 1️⃣  Define the prefix and compute the *real* branch name
# --------------------------------------------------------------
BRANCH_PREFIX="worktreebranch-"               # <<<‑‑ set your desired prefix here
FULL_BRANCH="${BRANCH_PREFIX}${FEATURE_BRANCH}"   # e.g. worktreebranch‑myfeature

# Update the paths that depend on the branch name
WORKTREE_PATH="$WORKTREES_DIR/$FULL_BRANCH"

# Ensure worktrees directory exists
mkdir -p "$WORKTREES_DIR"


if [[ "$ACTION" == "merge" ]]; then
  cd "$WORKTREE_PATH"
  git add .
  git commit -m "Worktree changes" || true
  cd -
  git checkout "$BASE_BRANCH"
  git merge --no-edit "$FEATURE_BRANCH"
  git worktree remove "$WORKTREE_PATH"
  git branch -d "$FEATURE_BRANCH"
  echo "Merged and cleaned up worktree."
else
  # Create feature branch from base branch if it doesn't exist
  if ! git show-ref --verify --quiet refs/heads/$FEATURE_BRANCH; then
    git branch "$FEATURE_BRANCH" "$BASE_BRANCH"
  fi

  # Create worktree
  git worktree add "$WORKTREE_PATH" "$FEATURE_BRANCH"

  echo "Worktree created at $WORKTREE_PATH for branch $FEATURE_BRANCH (from $BASE_BRANCH)."
  echo "Make your changes, then run this script again with 'merge' as the third argument to merge and clean up."
fi
