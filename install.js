module.exports = {
  run: [
    {
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: {
        message: "git clone https://github.com/TechMitten/aicodezero app",
      },
    },
    {
      method: "shell.run",
      params: {
        path: "app",
        message: ["npm install", "npm run build"],
      },
    },
    {
      method: "notify",
      params: { html: "AI Code Zero is installed. Click <b>Start</b> to open it." },
    },
  ],
}
