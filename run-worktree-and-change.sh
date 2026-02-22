#!/bin/bash

FEATURE_BRANCH="myfeature"
BASE_BRANCH="master"
WORKTREES_DIR="../worktrees-word_ratchet"
WORKTREE_PATH="$WORKTREES_DIR/$FEATURE_BRANCH"

# Create worktree from main repo
./workbranch.sh "$FEATURE_BRANCH" "$BASE_BRANCH"

# Run change script from main repo, passing worktree path
bash ./change-in-worktree.sh "$WORKTREE_PATH"
