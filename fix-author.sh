#!/bin/bash
git config user.name "Divanshujain1"
git config user.email "divanshugokharu10222@gmail.com"

git filter-branch --env-filter '
OLD_EMAIL="SudoCode7@users.noreply.github.com"
CORRECT_NAME="Divanshujain1"
CORRECT_EMAIL="divanshugokharu10222@gmail.com"

if [ "$GIT_COMMITTER_EMAIL" = "$OLD_EMAIL" ]
then
    export GIT_COMMITTER_NAME="$CORRECT_NAME"
    export GIT_COMMITTER_EMAIL="$CORRECT_EMAIL"
fi
if [ "$GIT_AUTHOR_EMAIL" = "$OLD_EMAIL" ]
then
    export GIT_AUTHOR_NAME="$CORRECT_NAME"
    export GIT_AUTHOR_EMAIL="$CORRECT_EMAIL"
fi
' --tag-name-filter cat -- --branches --tags

git push -f origin main
