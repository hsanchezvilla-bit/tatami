# copia de vuelta al repositorio lo que se editó en /home/claude/uni
set -e
T=/home/claude/tatami/tools; U=/home/claude/uni
cp $U/src/*.py $U/src/*.js $U/src/*.css $T/src/; cp $U/b.sh $T/
for f in $T/pruebas/*; do n=$(basename $f); [ -f $U/$n ] && cp $U/$n $f; done
