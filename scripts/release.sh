echo "Checking release branch..."

git fetch origin release

if ! git merge-base --is-ancestor origin/release main; then
  echo ""
  echo "WARNING: Release branch has diverged from main."
  echo "This may happen if commits on main were amended or rebased."
  echo ""
  echo "Force push release to match main? This will replace"
  echo "the remote release branch history."
  echo ""

  read -r -p "Continue? [y/N] " CONFIRM

  if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
    echo "Release cancelled."
    exit 1
  fi

  echo "Force pushing main to release..."
  git push --force-with-lease origin main:release
else
  echo "Promoting main to release..."
  git push origin main:release
fi