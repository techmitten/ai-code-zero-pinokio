const { projectRoot } = require('./_root');

module.exports = {
  daemon: true,
  run: [
    {
      method: 'shell.run',
      params: {
        path: projectRoot,
        message: 'npm run build',
      },
    },
    {
      method: 'shell.run',
      params: {
        path: projectRoot,
        env: {
          // Keep this port fixed. The browser stores projects and AI keys per
          // origin (scheme + host + port), so a changing port starts with empty
          // storage. Set PORT in Pinokio's Configure tab if 3000 is taken.
          HOST: "{{envs.HOST || '127.0.0.1'}}",
          PORT: "{{envs.PORT || '3000'}}",
        },
        message: 'node server.js',
        on: [
          {
            // server.js prints "AI Code Zero is running. Open http://..."
            event: '/http:\\/\\/[^\\s\\n\\r]+/',
            done: true,
          },
        ],
      },
    },
    {
      when: '{{input && input.event && Array.isArray(input.event) && input.event.length > 0}}',
      method: 'local.set',
      params: {
        url: '{{input.event[0]}}',
      },
    },
  ],
};
