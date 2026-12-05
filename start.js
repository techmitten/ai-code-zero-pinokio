// Runs the browser version's server. The port is fixed on purpose: projects
// are saved in the browser's storage for http://localhost:<port>, so a new
// port each launch would make saved projects look like they disappeared.
module.exports = {
  daemon: true,
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        env: {
          PORT: "42013",
          // server.js listens on process.env.HOST, and Pinokio's conda shell
          // sets HOST to the compiler triplet (x86_64-conda-linux-gnu), which
          // makes listen() fail with EAI_AGAIN. Pin it to localhost.
          HOST: "127.0.0.1",
          // Keep the saved AI key next to the launcher, outside app/, so
          // Reset and Update don't remove it.
          AICODEZERO_DATA_DIR: "{{path.resolve(cwd, 'data')}}",
        },
        message: "node server.js",
        on: [{ event: "/http:\\/\\/\\S+/", done: true }],
      },
    },
    {
      method: "local.set",
      params: { url: "{{input.event[0]}}" },
    },
  ],
}
