# Install Node Version Manager (nvm)
curl -o- raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Load nvm into current session
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Install Node.js 18 (LTS version)
nvm install 18

# Set Node.js 18 as default
nvm use 18
nvm alias default 18

# Verify installation
node --version
npm --version
