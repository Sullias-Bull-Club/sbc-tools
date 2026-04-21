(function(){
'use strict';

function esc(s){ return String(s==null?'':s).replace(/[&<>\"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[m]; }); }
function jget(k,d){ try{ return JSON.parse(localStorage.getItem(k)||JSON.stringify(d)); }catch(e){ return d; } }
function jset(k,v){ localStorage.setItem(k, JSON.stringify(v)); }
function gPlayers(){ return jget('sbc_players', []); }
function sPlayers(v){ jset('sbc_players', v); }
function gCfg(){ return Object.assign({clubname:'Sullias Bull Club',primary:'#d63031',accent:'#e8a020',bgColor:'#0f1117',surface:'#1a1b2e',bgImage:'',surfaceTransparent:false,imageOpacity:35,keepFrameBg:true,githubOwner:'Sullias-Bull-Club',githubRepo:'sbc-tools',githubBranch:'main',versionFile:'version.json',currentVersion:'1.0.0',contentJsVersion:'1.0.0',contentJsPath:'content.js',bgImageName:''}, jget('sbc_cfg', {})); }
function sCfg(v){ jset('sbc_cfg', v); }
function initials(name){ return (name||'?').split(/\s+/).slice(0,2).map(x=>x[0]||'').join('').toUpperCase(); }
function avatar(p, size){
  size = size || 42;
  if(p && p.photo) return '<img src="'+p.photo+'" style="width:'+size+'px;height:'+size+'px;border-radius:50%;object-fit:cover;border:2px solid rgba(255,255,255,.15)">';
  return '<div style="width:'+size+'px;height:'+size+'px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:'+CFG.primary+';border:2px solid '+CFG.accent+';color:#fff;font-weight:700;font-size:'+(size*0.33)+'px">'+esc(initials(p&&p.name))+'</div>';
}

var CFG = gCfg();
if(document.getElementById('sbc-base-panel')) return;

var css = document.createElement('style');
css.textContent = ''+
'#sbc-base-btn{position:fixed;right:10px;top:120px;z-index:99990;width:46px;height:46px;border-radius:50%;background:'+CFG.primary+';border:2px solid '+CFG.accent+';color:#fff;font-weight:700;cursor:pointer;box-shadow:0 4px 18px rgba(0,0,0,.35)}'+
'#sbc-base-panel{position:fixed;top:0;right:-410px;width:390px;height:100vh;background:'+(CFG.surfaceTransparent?'rgba(0,0,0,.18)':CFG.surface)+';color:#f0eff4;z-index:99991;box-shadow:-10px 0 30px rgba(0,0,0,.45);transition:right .25s ease;font-family:Arial,sans-serif;display:flex;flex-direction:column;border-left:2px solid rgba(214,48,49,.35);backdrop-filter:blur(6px)}'+
'#sbc-base-panel.open{right:0}'+
'#sbc-h{padding:12px 14px;background:#12131c;border-bottom:2px solid '+CFG.primary+';display:flex;align-items:center;gap:10px}'+
'#sbc-close{margin-left:auto;background:none;border:none;color:#a0a0b0;font-size:24px;cursor:pointer}'+
'#sbc-tabs{display:flex;background:#0f1117;border-bottom:1px solid rgba(255,255,255,.08)}'+
'.sbc-tabbtn{flex:1;padding:10px 6px;background:none;border:none;color:#a0a0b0;font-size:12px;cursor:pointer;border-bottom:2px solid transparent}'+
'.sbc-tabbtn.on{color:'+CFG.accent+';border-bottom-color:'+CFG.accent+'}'+
'.sbc-tab{display:none;padding:12px 14px;overflow:auto;background:'+(CFG.keepFrameBg!==false?'rgba(15,17,23,.72)':'transparent')+'}'+
'.sbc-tab.on{display:block}'+
'.sst{font-size:10px;font-weight:700;color:#8f92a3;text-transform:uppercase;letter-spacing:.14em;margin:12px 0 8px}'+
'.slb{display:block;font-size:11px;color:#a0a0b0;margin:0 0 4px}'+
'.si{width:100%;background:'+(CFG.keepFrameBg!==false?'#242736':'rgba(36,39,54,.45)')+';border:1px solid rgba(255,255,255,.1);border-radius:8px;padding:9px 10px;color:#fff;font-size:13px;margin:0 0 8px;box-sizing:border-box}'+
'.sbp{width:100%;background:'+CFG.primary+';color:#fff;border:none;border-radius:8px;padding:10px 12px;font-weight:700;cursor:pointer;margin:8px 0 6px}'+
'.sbg{width:100%;background:none;color:#a0a0b0;border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:10px 12px;cursor:pointer;margin:0 0 6px}'+
'.row{display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid rgba(255,255,255,.06);background:'+(CFG.keepFrameBg!==false?'rgba(15,17,23,.32)':'transparent')+'}'+
'.meta{flex:1;min-width:0}.meta strong{display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.meta span{font-size:11px;color:#a0a0b0}'+
'.grid2{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
'#sbc-photo-preview{width:64px;height:64px;border-radius:50%;border:2px dashed rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;background:#242736;color:#a0a0b0;cursor:pointer;overflow:hidden;margin:4px 0 10px}';
document.head.appendChild(css);

var btn = document.createElement('button');
btn.id='sbc-base-btn'; btn.textContent='SBC';
document.body.appendChild(btn);

var panel = document.createElement('div');
panel.id='sbc-base-panel';
panel.innerHTML = ''+
'<div id="sbc-h">'+
  '<div style="width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:'+CFG.primary+';border:2px solid '+CFG.accent+';font-weight:700">SBC</div>'+
  '<div><div style="font-weight:700;font-size:13px">'+esc(CFG.clubname)+'</div><div style="font-size:11px;color:#a0a0b0">Version 1_base</div></div>'+
  '<button id="sbc-close">×</button>'+
'</div>'+
'<div id="sbc-tabs">'+
  '<button class="sbc-tabbtn on" data-tab="params">Paramètres</button>'+
  '<button class="sbc-tabbtn" data-tab="joueurs">Joueurs</button>'+
  '<button class="sbc-tabbtn" data-tab="exports">Exports</button>'+
'</div>'+
'<div class="sbc-tab on" id="tab-params"></div>'+
'<div class="sbc-tab" id="tab-joueurs"></div>'+
'<div class="sbc-tab" id="tab-exports"></div>';
document.body.appendChild(panel);
if(CFG.bgImage){
  try{
    document.body.style.backgroundImage = 'linear-gradient(rgba(0,0,0,'+(CFG.imageOpacity/100)+'), rgba(0,0,0,'+(CFG.imageOpacity/100)+')), url(' + CFG.bgImage + ')';
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundPosition = 'center center';
    document.body.style.backgroundAttachment = 'fixed';
  }catch(e){}
}

function openPanel(){ panel.classList.add('open'); }
function closePanel(){ panel.classList.remove('open'); }
btn.addEventListener('click', openPanel);
panel.querySelector('#sbc-close').addEventListener('click', closePanel);

panel.querySelectorAll('.sbc-tabbtn').forEach(function(b){
  b.addEventListener('click', function(){
    panel.querySelectorAll('.sbc-tabbtn').forEach(x=>x.classList.remove('on'));
    panel.querySelectorAll('.sbc-tab').forEach(x=>x.classList.remove('on'));
    b.classList.add('on');
    panel.querySelector('#tab-'+b.dataset.tab).classList.add('on');
    render(b.dataset.tab);
  });
});

function render(tab){
  if(tab==='params') return renderParams();
  if(tab==='joueurs') return renderPlayers();
  if(tab==='exports') return renderExports();
}


async function checkGithubUpdate(){
  var cfg = gCfg();
  var owner = (cfg.githubOwner||'').trim();
  var repo = (cfg.githubRepo||'').trim();
  var branch = (cfg.githubBranch||'main').trim();
  var versionFile = (cfg.versionFile||'version.json').trim();
  var current = (cfg.currentVersion||'1.0.0').trim();
  var localJsVersion = (cfg.contentJsVersion||current||'1.0.0').trim();
  var jsPath = (cfg.contentJsPath||'content.js').trim();
  if(!owner || !repo){ alert("Renseigne d'abord GitHub owner et repo dans Paramètres."); return; }
  var url = 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + branch + '/' + versionFile + '?t=' + Date.now();
  var rawJsUrl = 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + branch + '/' + jsPath;
  try{
    var btn = panel.querySelector('#cfg-check-update');
    var box = panel.querySelector('#cfg-update-result');
    if(btn){ btn.disabled = true; btn.textContent = 'Recherche...'; }
    if(box){ box.innerHTML = 'Vérification en cours...'; }
    fetch(url)
      .then(function(r){ if(!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function(txt){
        var data = JSON.parse(txt);
        var latest = String(data.version || data.tag || '').replace(/^v/i,'').trim();
        var dl = data.url || ('https://github.com/' + owner + '/' + repo);
        var note = data.notes || '';
        var latestJs = String(data.contentJsVersion || data.content_js_version || data.version || '').replace(/^v/i,'').trim();
        var remoteJsPath = String(data.contentJsPath || data.content_js_path || jsPath).trim() || 'content.js';
        rawJsUrl = 'https://raw.githubusercontent.com/' + owner + '/' + repo + '/' + branch + '/' + remoteJsPath;
        if(!latest) throw new Error('Champ version manquant dans ' + versionFile);
        var local = current.replace(/^v/i,'').trim();
        var isNew = latest !== local;
        var jsNew = latestJs && latestJs !== localJsVersion.replace(/^v/i,'').trim();
        var msg = '';
        msg += isNew
          ? '<div class="upd ok">🆕 Mise à jour disponible : <b>'+esc(latest)+'</b><br>Version actuelle : '+esc(current)+(note?'<br>'+esc(note):'')+'</div>'
          : '<div class="upd">✅ Tu es déjà à jour ('+esc(current)+')</div>';
        msg += '<div class="upd" style="margin-top:8px">📄 Version locale de content.js : <b>'+esc(localJsVersion)+'</b>'+(latestJs?'<br>📦 Version distante de content.js : <b>'+esc(latestJs)+'</b>':'')+(jsNew?'<br><span style="color:#9be7a6">Un nouveau content.js est disponible.</span>':'')+'<br><a target="_blank" rel="noopener noreferrer" href="'+esc(rawJsUrl)+'" style="color:#fff;text-decoration:underline">Ouvrir le fichier brut GitHub</a><br><span style="opacity:.9">Remplace ce fichier dans ton extension locale, puis recharge l\'extension dans Chrome.</span></div>';
        msg += '<div class="upd" style="margin-top:8px"><a target="_blank" rel="noopener noreferrer" href="'+esc(dl)+'" style="color:#fff;text-decoration:underline">Voir le dépôt</a></div>';
        if(box){ box.innerHTML = msg; }
      })
      .catch(function(err){
        if(box){ box.innerHTML = '<div class="upd err">Erreur de vérification : '+esc(err.message)+'<br>URL testée : '+esc(url)+'<br><a target="_blank" rel="noopener noreferrer" href="'+esc(rawJsUrl)+'" style="color:#fff;text-decoration:underline">Ouvrir quand même le fichier brut GitHub</a></div>'; }
      })
      .finally(function(){ if(btn){ btn.disabled = false; btn.textContent = '🔎 Rechercher une mise à jour'; } });
  }catch(e){ alert('Erreur : ' + e.message); }
}

function renderParams(){
  var el = panel.querySelector('#tab-params');
  var cfg = gCfg();
  el.innerHTML = ''+
    '<div class="sst">Personnalisation</div>'+
    '<label class="slb">Nom du club</label><input class="si" id="cfg-club" value="'+esc(cfg.clubname)+'">'+
    '<div class="grid2">'+
      '<div><label class="slb">Couleur principale</label><input class="si" id="cfg-primary" type="color" value="'+esc(cfg.primary)+'" style="height:42px;padding:4px"></div>'+
      '<div><label class="slb">Couleur accent</label><input class="si" id="cfg-accent" type="color" value="'+esc(cfg.accent)+'" style="height:42px;padding:4px"></div>'+
    '</div>'+
    '<div class="grid2">'+
      '<div><label class="slb">Fond principal</label><input class="si" id="cfg-bg" type="color" value="'+esc(cfg.bgColor)+'" style="height:42px;padding:4px"></div>'+
      '<div><label class="slb">Couleur panneau</label><input class="si" id="cfg-surface" type="color" value="'+esc(cfg.surface)+'" style="height:42px;padding:4px"></div>'+
    '</div>'+
    '<label class="slb">Image de fond (URL ou image locale)</label><input class="si" id="cfg-bgimg" value="'+esc(cfg.bgImage||'')+'" placeholder="https://.../image.jpg">'+
    '<label class="slb">Choisir une image locale</label><input class="si" id="cfg-bgfile" type="file" accept="image/*" style="padding:6px">'+
    '<div class="smini" id="cfg-bgfile-name" style="margin:-2px 0 8px;color:#cfcfe6;font-size:12px">'+esc(cfg.bgImageName||'Aucun fichier local sélectionné')+'</div>'+
    '<label class="slb">Incrustation image de fond : <span id="cfg-opv">'+(cfg.imageOpacity||35)+'%</span></label>'+
    '<input class="si" id="cfg-opacity" type="range" min="0" max="100" value="'+(cfg.imageOpacity||35)+'" style="padding:0">'+
    '<label class="slb" style="display:flex;align-items:center;gap:8px;margin:6px 0 8px"><input id="cfg-keepbg" type="checkbox" '+(cfg.keepFrameBg!==false?'checked':'')+'> Garder le fond des cadres pour la lisibilité</label>'+
    '<label class="slb" style="display:flex;align-items:center;gap:8px;margin:6px 0 10px"><input id="cfg-transparent" type="checkbox" '+(cfg.surfaceTransparent?'checked':'')+'> Rendre le panneau plus transparent</label>'+
    '<div class="sst" style="margin-top:14px">Mises à jour</div>'+
    '<div class="grid2">'+
      '<div><label class="slb">Owner</label><input class="si" id="cfg-gh-owner" value="'+esc(cfg.githubOwner||'Sullias-Bull-Club')+'" placeholder="Sullias-Bull-Club"></div>'+
      '<div><label class="slb">Repository</label><input class="si" id="cfg-gh-repo" value="'+esc(cfg.githubRepo||'sbc-tools')+'" placeholder="sbc-tools"></div>'+
    '</div>'+
    '<div class="grid2">'+
      '<div><label class="slb">Branche</label><input class="si" id="cfg-gh-branch" value="'+esc(cfg.githubBranch||'main')+'" placeholder="main"></div>'+
      '<div><label class="slb">Fichier version</label><input class="si" id="cfg-version-file" value="'+esc(cfg.versionFile||'version.json')+'" placeholder="version.json"></div>'+
    '</div>'+
    '<div class="grid2">'+
      '<div><label class="slb">Version actuelle</label><input class="si" id="cfg-current-version" value="'+esc(cfg.currentVersion||'1.0.0')+'" placeholder="1.0.0"></div>'+
      '<div><label class="slb">Version locale content.js</label><input class="si" id="cfg-contentjs-version" value="'+esc(cfg.contentJsVersion||'1.0.0')+'" placeholder="1.0.0"></div>'+
    '</div>'+
    '<label class="slb">Chemin du fichier JS dans GitHub</label><input class="si" id="cfg-contentjs-path" value="'+esc(cfg.contentJsPath||'content.js')+'" placeholder="content.js">'+
    '<button class="sbp" id="cfg-check-update">🔎 Rechercher une mise à jour</button>'+
    '<div id="cfg-update-result" style="margin:8px 0 12px"></div>'+
    '<button class="sbp" id="cfg-save">💾 Sauvegarder</button>'+
    '<button class="sbg" id="cfg-reset">↩ Réinitialiser</button>';

  var slider = el.querySelector('#cfg-opacity');
  var valueLabel = el.querySelector('#cfg-opv');
  if(slider && valueLabel){
    slider.addEventListener('input', function(){ valueLabel.textContent = slider.value + '%'; });
  }

  var bgFile = el.querySelector('#cfg-bgfile');
  var bgFileName = el.querySelector('#cfg-bgfile-name');
  var localBgData = cfg.bgImage || '';
  var localBgName = cfg.bgImageName || '';
  if(bgFile){
    bgFile.addEventListener('change', function(){
      var file = bgFile.files && bgFile.files[0];
      if(!file) return;
      var reader = new FileReader();
      reader.onload = function(){
        localBgData = reader.result;
        localBgName = file.name || 'image locale';
        if(bgFileName) bgFileName.textContent = 'Fichier local : ' + localBgName;
        var urlInput = el.querySelector('#cfg-bgimg');
        if(urlInput) urlInput.value = '';
      };
      reader.readAsDataURL(file);
    });
  }

  el.querySelector('#cfg-check-update').addEventListener('click', function(){
    sCfg({
      clubname: el.querySelector('#cfg-club').value.trim() || 'Sullias Bull Club',
      primary: el.querySelector('#cfg-primary').value,
      accent: el.querySelector('#cfg-accent').value,
      bgColor: el.querySelector('#cfg-bg').value,
      surface: el.querySelector('#cfg-surface').value,
      bgImage: el.querySelector('#cfg-bgimg').value.trim() || localBgData,
      bgImageName: (el.querySelector('#cfg-bgimg').value.trim() ? '' : localBgName),
      surfaceTransparent: !!el.querySelector('#cfg-transparent').checked,
      imageOpacity: parseInt(el.querySelector('#cfg-opacity').value || '35', 10),
      keepFrameBg: !!el.querySelector('#cfg-keepbg').checked,
      githubOwner: el.querySelector('#cfg-gh-owner').value.trim(),
      githubRepo: el.querySelector('#cfg-gh-repo').value.trim(),
      githubBranch: el.querySelector('#cfg-gh-branch').value.trim() || 'main',
      versionFile: el.querySelector('#cfg-version-file').value.trim() || 'version.json',
      currentVersion: el.querySelector('#cfg-current-version').value.trim() || '1.0.0',
      contentJsVersion: el.querySelector('#cfg-contentjs-version').value.trim() || '1.0.0',
      contentJsPath: el.querySelector('#cfg-contentjs-path').value.trim() || 'content.js'
    });
    checkGithubUpdate();
  });

  el.querySelector('#cfg-save').addEventListener('click', function(){
    sCfg({
      clubname: el.querySelector('#cfg-club').value.trim() || 'Sullias Bull Club',
      primary: el.querySelector('#cfg-primary').value,
      accent: el.querySelector('#cfg-accent').value,
      bgColor: el.querySelector('#cfg-bg').value,
      surface: el.querySelector('#cfg-surface').value,
      bgImage: el.querySelector('#cfg-bgimg').value.trim() || localBgData,
      bgImageName: (el.querySelector('#cfg-bgimg').value.trim() ? '' : localBgName),
      surfaceTransparent: !!el.querySelector('#cfg-transparent').checked,
      imageOpacity: parseInt(el.querySelector('#cfg-opacity').value || '35', 10),
      keepFrameBg: !!el.querySelector('#cfg-keepbg').checked,
      githubOwner: el.querySelector('#cfg-gh-owner').value.trim(),
      githubRepo: el.querySelector('#cfg-gh-repo').value.trim(),
      githubBranch: el.querySelector('#cfg-gh-branch').value.trim() || 'main',
      versionFile: el.querySelector('#cfg-version-file').value.trim() || 'version.json',
      currentVersion: el.querySelector('#cfg-current-version').value.trim() || '1.0.0',
      contentJsVersion: el.querySelector('#cfg-contentjs-version').value.trim() || '1.0.0',
      contentJsPath: el.querySelector('#cfg-contentjs-path').value.trim() || 'content.js'
    });
    alert('Paramètres sauvegardés. Rechargement...');
    location.reload();
  });
  el.querySelector('#cfg-reset').addEventListener('click', function(){
    if(!confirm('Réinitialiser les paramètres ?')) return;
    localStorage.removeItem('sbc_cfg');
    location.reload();
  });
}

function renderPlayers(){
  var el = panel.querySelector('#tab-joueurs');
  var players = gPlayers();
  el.innerHTML = ''+
    '<div class="sst">Ajouter un joueur</div>'+
    '<label class="slb">Nom du joueur</label><input class="si" id="pl-name" placeholder="Nom du joueur">'+
    '<input type="file" id="pl-file" accept="image/*" style="display:none">'+
    '<div id="sbc-photo-preview">📷</div>'+
    '<button class="sbp" id="pl-add">+ Ajouter</button>'+
    '<div class="sst">Liste ('+players.length+')</div>'+
    '<div id="pl-list"></div>';

  var preview = el.querySelector('#sbc-photo-preview');
  var file = el.querySelector('#pl-file');
  var photoData = '';
  preview.addEventListener('click', function(){ file.click(); });
  file.addEventListener('change', function(){
    var f = file.files && file.files[0]; if(!f) return;
    var rd = new FileReader();
    rd.onload = function(){ photoData = rd.result; preview.innerHTML = '<img src="'+photoData+'" style="width:100%;height:100%;object-fit:cover">'; };
    rd.readAsDataURL(f);
  });
  el.querySelector('#pl-add').addEventListener('click', function(){
    var name = el.querySelector('#pl-name').value.trim();
    if(!name) return alert('Nom requis');
    players.push({id:Date.now(), name:name, photo:photoData||''});
    sPlayers(players);
    renderPlayers();
  });

  var list = el.querySelector('#pl-list');
  if(!players.length){ list.innerHTML = '<div style="color:#8f92a3;font-size:12px">Aucun joueur pour le moment.</div>'; return; }
  list.innerHTML = players.map(function(p){
    return '<div class="row">'+avatar(p,42)+'<div class="meta"><strong>'+esc(p.name)+'</strong><span>Joueur enregistré</span></div><button class="sbg del" data-id="'+p.id+'" style="width:auto;padding:6px 10px;margin:0">Suppr.</button></div>';
  }).join('');
  list.querySelectorAll('.del').forEach(function(b){
    b.addEventListener('click', function(){
      var id = +b.dataset.id;
      sPlayers(gPlayers().filter(function(p){ return p.id!==id; }));
      renderPlayers();
    });
  });
}

function renderExports(){
  var el = panel.querySelector('#tab-exports');
  el.innerHTML = ''+
    '<div class="sst">Sauvegarde</div>'+
    '<button class="sbp" id="ex-dl">⬇ Export JSON</button>'+
    '<input type="file" id="ex-file" accept="application/json" style="display:none">'+
    '<button class="sbg" id="ex-up">⬆ Import JSON</button>'+
    '<button class="sbg" id="ex-reset" style="color:#ff8f8f;border-color:rgba(255,80,80,.25)">🗑 Effacer les données</button>';
  el.querySelector('#ex-dl').addEventListener('click', function(){
    var data = { cfg:gCfg(), players:gPlayers() };
    var blob = new Blob([JSON.stringify(data,null,2)], {type:'application/json'});
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'sbc-base-export.json';
    a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); }, 500);
  });
  var fi = el.querySelector('#ex-file');
  el.querySelector('#ex-up').addEventListener('click', function(){ fi.click(); });
  fi.addEventListener('change', function(){
    var f = fi.files && fi.files[0]; if(!f) return;
    var rd = new FileReader();
    rd.onload = function(){
      try{
        var data = JSON.parse(rd.result);
        if(data.cfg) sCfg(data.cfg);
        if(Array.isArray(data.players)) sPlayers(data.players);
        alert('Import réussi. Rechargement...');
        location.reload();
      }catch(e){ alert('Fichier invalide'); }
    };
    rd.readAsText(f);
  });
  el.querySelector('#ex-reset').addEventListener('click', function(){
    if(!confirm('Effacer toutes les données ?')) return;
    localStorage.removeItem('sbc_cfg');
    localStorage.removeItem('sbc_players');
    location.reload();
  });
}

render('params');
})();
