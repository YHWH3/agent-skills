#!/usr/bin/env bash
# Flag common tells of generated design and copy in HTML, CSS, JSX or Markdown files.
# usage: scripts/slop-scan.sh FILE...    Every hit needs a look: class names, proper nouns and real data are fine.
set -u
[ $# -eq 0 ] && { echo "usage: slop-scan.sh FILE..."; exit 1; }
total=0
check() { # label, regex, files...
  local label="$1" re="$2"; shift 2
  local out; out=$(grep -n -i -E -o ".{0,40}($re).{0,40}" "$@" 2>/dev/null | head -12)
  if [ -n "$out" ]; then
    local n; n=$(grep -i -E -o "$re" "$@" 2>/dev/null | wc -l | tr -d ' ')
    total=$((total + n)); printf '\n%s (%s)\n%s\n' "$label" "$n" "$out"
  fi
}
check "Em dashes" "—" "$@"
check "Banned words" "\b(delve|foster|leverage|utili[sz]e|facilitate|empower|streamline|robust|seamless(ly)?|cutting-edge|game.?changer|tapestry|realm|beacon|multifaceted|meticulous(ly)?|intricate|paramount|transformative|elevate|embark|supercharge|harness|ever-evolving|crafted|passionate|unlock|world-class|next-level|revolutioni[sz]e)\b" "$@"
check "Binary contrasts" "(not just|isn.t just|it.s not .{1,30}, it.s|not only .{1,40} but)" "$@"
check "Puffery" "(testament|pivotal|plays a (vital|key|crucial) role|showcas(e|ing)|underscor(e|ing)|in today.s)" "$@"
check "Throat-clearing" "(here.s the thing|let.s dive|it.s worth noting|at the end of the day|the truth is)" "$@"
check "Middle-dot meta strings" "[A-Za-z] · [A-Za-z]" "$@"
check "Arrows appended to link text" "[A-Za-z.] ?(→|&rarr;)\s*<\/(a|button)" "$@"
check "Numbered markers" ">\s*0[1-9]\s*<" "$@"
check "Uppercase letter-spaced labels (CSS)" "text-transform:\s*uppercase[^}]*letter-spacing|letter-spacing:[^;]*;[^}]*text-transform:\s*uppercase" "$@"
check "Monospace UI labels (CSS)" "(font(-family)?:[^;]*(mono|courier|consolas|menlo))" "$@"
check "Gradient text / glow" "(background-clip:\s*text|-webkit-text-fill-color:\s*transparent|text-shadow:[^;]*0 0 [0-9]+px)" "$@"
check "Neon accents" "#(39ff14|00ff[0-9a-f]{2}|ccff00|b4ff00|a3ff12|00e5ff|7cfc00)" "$@"
check "Identical card shadows" "box-shadow:\s*0 [0-9]+px [0-9]+px rgba\(0,\s*0,\s*0,\s*0?\.1\)" "$@"
check "Placeholder content" "(lorem ipsum|placeholder|your (name|company) here|\bTODO\b)" "$@"
echo; if [ "$total" -eq 0 ]; then echo "slop-scan: no tells found"; else echo "slop-scan: $total possible tell(s). Fix the real ones; class names, proper nouns and real data are fine."; fi
