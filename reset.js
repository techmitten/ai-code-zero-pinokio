const { projectRoot } = require('./_root');

module.exports = {
  run: [
    {
      method: 'shell.run',
      params: {
        path: projectRoot,
        // force: true makes this safe to run even if one of the folders is
        // already gone.
        message: 'node -e "const fs=require(\'node:fs\'); for (const p of [\'node_modules\',\'dist\']) fs.rmSync(p,{recursive:true,force:true})"',
      },
    },
  ],
};
