"""Lokasi file dan ffmpeg untuk skrip musik/teks. Berlaku di Windows, macOS, dan Linux."""
import os,sys,glob
AKAR=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
SMP=os.path.join(AKAR,'alat','musik','smp')
IVANKA=os.path.join(AKAR,'musik','piano-sedih','02-Untuk-Ivanka-asli.mp3')
def _ff():
    if os.environ.get('FFMPEG'):return os.environ['FFMPEG']
    for n in('ffmpeg.exe','ffmpeg'):
        f=os.path.join(AKAR,'node_modules','ffmpeg-static',n)
        if os.path.exists(f):return f
    return 'ffmpeg'
FF=_ff()
for s in(sys.stdout,sys.stderr):
    try:s.reconfigure(encoding='utf-8')
    except Exception:pass
