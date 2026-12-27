#!/usr/bin/env bash
# Really compiles and runs content-src/progav/code/*.java and stores what they print in <name>.out (shown in the lessons).
# usage: scripts/java-run.sh <folder with the h2 / hibernate jars> [Name ...]
set -u
LIB=$1; shift
cd "$(dirname "$0")/../content-src/progav/code" || exit 1
TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
run() {
  n=$1
  javac -proc:none -Xlint:all,-serial,-processing,-this-escape,-try -cp "$2/*" -d "$3/$n" "$n.java" 2>"$3/$n.err" || { echo "FAIL $n"; head -5 "$3/$n.err"; return; }
  [ "$n" = Fenetre ] && { echo "ok   $n (window: compiled only)"; return; }
  if timeout 50 java -cp "$3/$n:$2/*" "$n" >"$n.out" 2>"$3/$n.err"; then echo "ok   $n"; else echo "FAIL $n"; head -5 "$3/$n.err"; fi
}
export -f run
if [ $# -gt 0 ]; then printf '%s\n' "$@"; else basename -s .java -- *.java; fi | xargs -P 4 -I{} bash -c 'run "$@"' _ {} "$LIB" "$TMP"
