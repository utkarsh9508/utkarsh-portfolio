#!/bin/zsh -l
# Double-click to run the portfolio on this Mac. Close this window to stop it.
cd "$(dirname "$0")" || exit 1
export PATH="$PATH:/opt/homebrew/bin:/usr/local/bin"
[ -s "$HOME/.nvm/nvm.sh" ] && . "$HOME/.nvm/nvm.sh"

if ! command -v npm >/dev/null; then
  echo "Node.js isn't installed. Get the LTS version from https://nodejs.org, then open this file again."
  read -k 1 "?Press any key to close."
  exit 1
fi

if [ ! -f node_modules/.installed ] || [ package-lock.json -nt node_modules/.installed ]; then
  echo "First run: installing what the site needs. This happens once."
  npm install || { read -k 1 "?Install failed. Press any key to close."; exit 1; }
  touch node_modules/.installed
fi

echo "Starting your portfolio. It opens in your browser. Close this window to stop it."
npm run dev -- --open
