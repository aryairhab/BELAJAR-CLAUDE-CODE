#!/bin/sh
# usage: scripts/flick.sh <from> <to>  -> prints max frame-to-frame YAVG swings that alternate (flicker)
npx remotion render src/index.ts Furnishare out/t.mp4 --frames=$1-$2 --muted --codec=h264 ${CONC:+--concurrency=$CONC} >/dev/null 2>&1
ffmpeg -hide_banner -nostats -i out/t.mp4 -vf "signalstats,metadata=print:key=lavfi.signalstats.YAVG" -an -f null - 2>&1 | grep -oE "YAVG=[0-9.]+" | cut -d= -f2 | python3 -c "
import sys
v=[float(x) for x in sys.stdin]
sp=[round(abs(v[i]-v[i-1]),1) for i in range(1,len(v)-1) if (v[i]-v[i-1])*(v[i+1]-v[i])<0 and abs(v[i]-v[i-1])>1.5]
print('frames',len(v),'flicker spikes',len(sp),sp[:8])"
