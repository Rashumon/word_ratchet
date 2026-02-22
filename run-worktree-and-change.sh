#!/bin/bash


FEATURE_BRANCH="myfeature100"
BRANCH_PREFIX="worktreebranch-"               # <<<‑‑ set your desired prefix here
FULL_BRANCH="${BRANCH_PREFIX}${FEATURE_BRANCH}"   # e.g. worktreebranch‑myfeature

BASE_BRANCH="master"
WORKTREES_DIR="../worktrees-word_ratchet"
WORKTREE_PATH="$WORKTREES_DIR/$FULL_BRANCH"

# Create worktree from main repo
./workbranch.sh "$FEATURE_BRANCH" "$BASE_BRANCH"

# Run change script from main repo, passing worktree path
bash ./change-in-worktree.sh "$WORKTREE_PATH"
