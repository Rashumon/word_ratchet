#!/bin/bash


# Example: add a comment to testWorkTrees/testLog.md in the worktree
WORKTREE_PATH="${1:-.}"
LOG_MD="$WORKTREE_PATH/testWorkTrees/testLog.md"

if [[ -f "$LOG_MD" ]]; then
  echo "# Automated change: $(date)" >> "$LOG_MD"
  echo "Added comment to $LOG_MD"
else
  echo "$LOG_MD not found."
fi
