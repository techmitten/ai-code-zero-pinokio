// Pulls the latest AI Code Zero and rebuilds it.
module.exports = {
  run: [
    {
      method: "shell.run",
      params: {
        path: "app",
        message: ["git pull", "npm install", "npm run build"],
      },
    },
  ],
}
