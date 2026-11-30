import {execFileSync} from 'node:child_process';
import {mkdir,writeFile} from 'node:fs/promises';

const repo='Parthawe/folklore-ui';
function get(path){return JSON.parse(execFileSync('gh',['api',path],{encoding:'utf8',stdio:['ignore','pipe','pipe']}));}
function optional(path){
 try{return {available:true,data:get(path)};}
 catch{return {available:false,note:'Unavailable. Check gh authentication and repository traffic permissions.'};}
}
try{
 const repository=get(`repos/${repo}`),views=optional(`repos/${repo}/traffic/views`),clones=optional(`repos/${repo}/traffic/clones`),release=optional(`repos/${repo}/releases/latest`);
 const traffic=result=>result.available?{available:true,count:result.data.count,uniques:result.data.uniques}:result;
 const capturedAt=new Date().toISOString();
 const snapshot={
  repository:repo,capturedAt,stars:repository.stargazers_count,forks:repository.forks_count,
  viewsLast14Days:traffic(views),clonesLast14Days:traffic(clones),
  latestRelease:release.available?{tag:release.data.tag_name,url:release.data.html_url,assets:release.data.assets.map(asset=>({name:asset.name,downloads:asset.download_count}))}:release,
  limits:['GitHub traffic totals cover a limited rolling window; do not sum overlapping snapshots.','Downloads are not verified installs and may include maintainer or automated requests.','This records aggregate GitHub metrics, not website visitor tracking or causal attribution.']
 };
 await mkdir('artifacts',{recursive:true});
 const file=`artifacts/growth-${capturedAt.replaceAll(':','-')}.json`;
 await writeFile(file,JSON.stringify(snapshot,null,2)+'\n');
 console.log(JSON.stringify({file,stars:snapshot.stars,forks:snapshot.forks,views:snapshot.viewsLast14Days,clones:snapshot.clonesLast14Days,release:snapshot.latestRelease},null,2));
}catch{
 console.error('Could not read the repository. Check `gh auth status` and access to '+repo+'.');process.exitCode=1;
}
