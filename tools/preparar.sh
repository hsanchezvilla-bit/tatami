# deja todo en las rutas que esperan los scripts; correr desde un clon en /home/claude/tatami
set -e
T=/home/claude/tatami/tools; mkdir -p /home/claude/uni /home/claude/app/logo
cp -r $T/src $T/fonts $T/base_bjj.html $T/base_bc.html $T/base_sw.js $T/viejas.json $T/b.sh /home/claude/uni/
cp $T/pruebas/* /home/claude/uni/; cp $T/app/*.js /home/claude/app/; cp $T/app/logo/* /home/claude/app/logo/
