import {build} from 'esbuild';
import {writeFile} from 'node:fs/promises';

const js=await build({entryPoints:['card.jsx'],bundle:true,target:'es2020',minify:true,
  legalComments:'inline',write:false});
await writeFile('../winter.js',js.outputFiles[0].text.replace(/[ \t]+$/gm,''));
