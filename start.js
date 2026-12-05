module.exports = {
  daemon: true,
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        env: {
          PORT: "42013",
          HOST: "127.0.0.1",
          AICODEZERO_DATA_DIR: "{{path.resolve(cwd, 'data')}}",
        },
        message: "node server.js",
        on: [{ event: "/http:\\/\\S+/", done: true }],
      },
    },
    {
      method: "local.set",
      params: { url: "{{input.event[0]}}" },
    },
  ],
}
