const path = require('node:path');
const { projectRoot } = require('./_root');

const TITLE = 'AI Code Zero';
const DESCRIPTION = 'Turn a text prompt into a working app, website, or browser game, with a live sandboxed preview. Runs locally in your browser with your own AI key.';
const GITHUB = 'https://github.com/TechMitten/aicodezero';

const launcher = (prefix) => ({
  version: '8.0.0',
  title: TITLE,
  description: DESCRIPTION,
  icon: `${prefix}icon.png`,
  menu: async (kernel, info) => {
    const script = (name) => `${prefix}${name}`;
    const installed = info.exists(path.join(projectRoot, 'node_modules'));
    const running = {
      install: info.running(script('install.js')),
      start: info.running(script('start.js')),
      update: info.running(script('update.js')),
      reset: info.running(script('reset.js')),
    };

    if (running.install) {
      return [{
        default: true,
        icon: 'fa-solid fa-plug',
        text: 'Installing',
        href: script('install.js'),
      }];
    }

    if (running.update) {
      return [{
        default: true,
        icon: 'fa-solid fa-rotate',
        text: 'Updating',
        href: script('update.js'),
      }];
    }

    if (running.reset) {
      return [{
        default: true,
        icon: 'fa-solid fa-broom',
        text: 'Resetting',
        href: script('reset.js'),
      }];
    }

    if (installed) {
      if (running.start) {
        const local = info.local(script('start.js'));
        if (local && local.url) {
          return [{
            default: true,
            icon: 'fa-solid fa-rocket',
            text: 'Open AI Code Zero',
            href: local.url,
          }, {
            icon: 'fa-solid fa-terminal',
            text: 'Terminal',
            href: script('start.js'),
          }];
        }
        return [{
          default: true,
          icon: 'fa-solid fa-terminal',
          text: 'Starting',
          href: script('start.js'),
        }];
      }

      return [{
        default: true,
        icon: 'fa-solid fa-power-off',
        text: 'Start',
        href: script('start.js'),
      }, {
        icon: 'fa-solid fa-rotate',
        text: 'Update',
        href: script('update.js'),
      }, {
        icon: 'fa-solid fa-plug',
        text: 'Reinstall',
        href: script('install.js'),
      }, {
        icon: 'fa-solid fa-broom',
        text: 'Reset',
        href: script('reset.js'),
        confirm: 'This deletes node_modules and dist. Continue?',
      }, {
        icon: 'fa-solid fa-book',
        text: 'README',
        href: `${script('README.md')}?raw=true`,
      }, {
        icon: 'fa-brands fa-github',
        text: 'GitHub',
        href: GITHUB,
      }];
    }

    return [{
      default: true,
      icon: 'fa-solid fa-plug',
      text: 'Install',
      href: script('install.js'),
    }, {
      icon: 'fa-solid fa-book',
      text: 'README',
      href: `${script('README.md')}?raw=true`,
    }, {
      icon: 'fa-brands fa-github',
      text: 'GitHub',
      href: GITHUB,
    }];
  },
});

module.exports = launcher('');
module.exports.forRoot = () => launcher('pin/');
