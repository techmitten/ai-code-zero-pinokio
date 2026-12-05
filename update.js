const { projectRoot } = require('./_root');

module.exports = {
  run: [
    {
      method: 'shell.run',
      params: {
        path: projectRoot,
        // Pull only when this is a git checkout. Local copies still update
        // their dependencies below.
        message: 'node -e "const fs=require(\'node:fs\'); const {execSync}=require(\'node:child_process\'); if(fs.existsSync(\'.git\')) execSync(\'git pull --ff-only\',{stdio:\'inherit\'})"',
      },
    },
    {
      method: 'shell.run',
      params: {
        path: projectRoot,
        message: 'npm install --no-audit --no-fund',
      },
    },
  ],
};
