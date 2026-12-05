const { projectRoot } = require('./_root');

module.exports = {
  run: [
    {
      method: 'shell.run',
      params: {
        path: projectRoot,
        message: [
          'node --version',
          'npm --version',
          'npm install --no-audit --no-fund',
        ],
      },
    },
  ],
};
