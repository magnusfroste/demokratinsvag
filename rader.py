#!/usr/bin/env python3
"""rader.py – plockar ut exakt de meningar appen säger ur public/data.js och
skriver rader.json ({mening: fil-id}) som rostbygg.py spelar in."""
import json
import os
import subprocess

HERE = os.path.dirname(os.path.abspath(__file__))
JS = r"""
const fs=require('fs'),vm=require('vm');
const sb={window:{},console};sb.globalThis=sb;vm.createContext(sb);
vm.runInContext(fs.readFileSync('public/data.js','utf8'),sb);
const D=sb.window.BL;
const ut={};
D.nivaer.forEach((nv,ni)=>{
  ut[nv.intro]='n'+ni+'i';
  ut[nv.fel1]='n'+ni+'f';
  nv.uppgifter.forEach((u,ui)=>{
    ut[u.q]='n'+ni+'q'+ui;
    ut[u.bra]='n'+ni+'b'+ui;
    ut[u.fel2]='n'+ni+'x'+ui;
  });
});
ut[D.FRASER.start]='start';
ut[D.FRASER.klarniva]='klar_niva';
ut[D.FRASER.klar]='klar_allt';
console.log(JSON.stringify(ut,null,1));
"""
rader = json.loads(subprocess.check_output(['node', '-e', JS], cwd=HERE).decode())
with open(os.path.join(HERE, 'rader.json'), 'w', encoding='utf-8') as f:
    json.dump(rader, f, ensure_ascii=False, indent=1)
print('repliker:', len(rader))
