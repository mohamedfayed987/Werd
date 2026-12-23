#!/bin/bash
# يبني نسخة وِرد من الأصل: التعديلات، ثم حذف التنسيقات الميتة، ثم حذف الدوال غير المستخدمة
set -e
S=/tmp/claude-0/s/276921159450/scratchpad
cp $S/index.orig.html /home/user/prod/index.html && cp $S/sw.orig.js /home/user/prod/sw.js
cd $S/tools && python3 -I patch3.py && python3 -I patch_lsn.py /home/user/prod/index.html ${LSN_MODE:-preview} ${LSN_OK:-} && python3 -I cssclean.py /home/user/prod/index.html
node jsdead.js /home/user/prod/index.html azCtx,near,pgTxt,rngOf,rowH,rvSec,srNight,uPlay | tail -1
