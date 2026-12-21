import {writeFileSync,rmSync} from 'node:fs'
import {build} from 'esbuild'
const {SUPABASE_URL:url,SUPABASE_PUBLISHABLE_KEY:key,GOOGLE_ENABLED}=process.env
if(url||key){
 if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url||'')||!key?.startsWith('sb_publishable_'))throw Error('Use a project URL and publishable key together')
 await build({stdin:{contents:"export {createClient} from '@supabase/supabase-js'",resolveDir:process.cwd()},bundle:true,minify:true,format:'esm',outfile:'public/client.js'})
}else rmSync('public/client.js',{force:true})
writeFileSync('public/config.js','export default '+JSON.stringify(url?{url,key,google:GOOGLE_ENABLED==='true'}:null))
import {copyFileSync} from 'node:fs'
const face='node_modules/@fontsource-variable/manrope/'
copyFileSync(face+'files/manrope-latin-wght-normal.woff2','public/manrope.woff2')
copyFileSync(face+'LICENSE','public/manrope-license.txt')
