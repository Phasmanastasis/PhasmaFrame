from __future__ import annotations
import math, shutil, subprocess, wave
from functools import lru_cache
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

ROOT=Path(__file__).resolve().parent
LOGO=Path(__file__).resolve().parents[2]/"apps/web/public/kasigla-logo.png"
FRAMES=ROOT/"frames"
W,H,FPS,DURATION=1920,1080,24,29.6
BG=(248,249,246); INK=(19,31,27); GREEN=(42,99,83); MINT=(218,237,224)
TEAL=(105,198,187); MUTED=(99,110,103); PAPER=(255,255,253); HAIR=(225,231,224); NAVY=(19,43,40)
FONTS={"regular":"/usr/share/fonts/open-sans/OpenSans-Regular.ttf","medium":"/usr/share/fonts/open-sans/OpenSans-Semibold.ttf","bold":"/usr/share/fonts/open-sans/OpenSans-Bold.ttf"}

@lru_cache(maxsize=None)
def font(size,weight="regular"): return ImageFont.truetype(FONTS[weight],size)
def clamp(x): return max(0.,min(1.,x))
def ease(x):
    x=clamp(x); return x*x*(3-2*x)
def out(x):
    x=clamp(x); return 1-(1-x)**3
def ramp(t,a,b): return ease((t-a)/max(.001,b-a))
def lerp(a,b,p): return a+(b-a)*p
def mixcolor(a,b,p): return tuple(round(lerp(x,y,p)) for x,y in zip(a,b))
def rr(d,box,radius,fill,outline=None,width=1): d.rounded_rectangle(box,radius=radius,fill=fill,outline=outline,width=width)
def txt(d,xy,s,size=16,color=INK,weight="regular",anchor=None): d.text(xy,s,font=font(size,weight),fill=color,anchor=anchor)

def paste(canvas,layer,x,y,scale=1.,opacity=1.):
    if opacity<=.005 or scale<=.005: return
    if scale!=1: layer=layer.resize((round(layer.width*scale),round(layer.height*scale)),Image.Resampling.LANCZOS)
    layer=layer.convert("RGBA")
    if opacity<.999: layer.putalpha(layer.getchannel("A").point(lambda a:round(a*opacity)))
    canvas.alpha_composite(layer,(round(x),round(y)))

@lru_cache(maxsize=8)
def logo_icon(size): return Image.open(LOGO).convert("RGBA").resize((size,size),Image.Resampling.LANCZOS)

def brand(canvas,x=112,y=72,size=42,dark=False,word_size=23):
    logo=logo_icon(size)
    paste(canvas,logo,x,y)
    title="KASIGLA" if word_size>30 else "Kasigla"
    weight="bold" if word_size>30 else "medium"
    ImageDraw.Draw(canvas).text((x+size+13,y+4),title,font=font(word_size,weight),fill=PAPER if dark else INK)

def background(t,dark=0.0):
    dark=clamp(dark)
    im=Image.new("RGBA",(W,H),(*mixcolor(BG,NAVY,dark),255)); d=ImageDraw.Draw(im)
    dx=math.sin(t*.2)*35
    d.ellipse((1270+dx,-490,2240+dx,490),fill=(*mixcolor((239,245,239),(34,67,59),dark),255))
    d.ellipse((-440,810,280,1530),fill=(*mixcolor((243,247,241),(25,53,46),dark),255))
    return im

def slip(value,date,tilt):
    card=Image.new("RGBA",(350,230),(0,0,0,0)); d=ImageDraw.Draw(card)
    rr(d,(6,6,344,224),20,PAPER,HAIR,2); txt(d,(32,34),"HOME READING",12,MUTED,"medium")
    txt(d,(32,66),value,28,INK,"bold"); d.line((32,113,318,113),fill=HAIR,width=2)
    txt(d,(32,132),date,13,MUTED,"medium"); txt(d,(32,166),"Lina Reyes",13,GREEN)
    return card.rotate(tilt,resample=Image.Resampling.BICUBIC,expand=False)

def phone(t):
    im=Image.new("RGBA",(500,860),(0,0,0,0)); d=ImageDraw.Draw(im)
    rr(d,(8,4,492,856),62,(27,39,34)); rr(d,(23,19,477,840),48,(250,250,247)); rr(d,(183,27,317,46),10,(27,39,34))
    txt(d,(62,78),"Hi, Lina Reyes",23,INK,"medium"); txt(d,(62,114),"Purok 3 · San Isidro",13,MUTED); d.line((62,151,438,151),fill=HAIR,width=2)
    if t<9.25:
        txt(d,(62,180),"Saved readings",18,INK,"medium"); rr(d,(323,169,438,209),20,GREEN); txt(d,(380,189),"+ Add",13,PAPER,"medium","mm")
        rows=[(226,"Today · 8:42 AM","132 / 84","76 bpm"),(330,"Oct 1 · 7:15 PM","128 / 82","74 bpm"),(434,"Sep 28 · 9:10 AM","136 / 86","78 bpm")]
        for y,date,bp,hr in rows:
            rr(d,(56,y,444,y+88),17,PAPER,HAIR,2); txt(d,(78,y+13),date,12,MUTED,"medium"); txt(d,(78,y+40),bp,23,INK,"bold"); txt(d,(421,y+54),hr,12,GREEN,"medium","ra")
        rr(d,(56,766,444,817),16,MINT); txt(d,(76,783),"Saved on this device",13,GREEN,"medium")
    elif t<12.55:
        txt(d,(62,180),"Add a reading",20,INK,"medium"); txt(d,(62,209),"Enter values from your monitor.",13,MUTED)
        fields=[("TOP NUMBER","132",9.25),("BOTTOM NUMBER","84",9.85),("HEART RATE","76",10.45)]
        for i,(name,value,start) in enumerate(fields):
            x=58+i*132; rr(d,(x,252,x+120,358),15,PAPER,HAIR,2); txt(d,(x+11,270),name,9,MUTED,"medium")
            n=min(len(value),max(0,int((t-start)*8))); txt(d,(x+12,302),value[:n],25,INK,"bold")
            if t>start and n<len(value) and int(t*3)%2==0: d.rectangle((x+14+n*13,309,x+16+n*13,339),fill=GREEN)
        txt(d,(62,394),"WHEN WAS IT MEASURED?",11,MUTED,"medium"); rr(d,(58,418,442,468),12,PAPER,HAIR,2); txt(d,(77,434),"Today · 8:42 AM",15,INK)
        txt(d,(62,490),"WHO MEASURED IT?",11,MUTED,"medium"); rr(d,(58,514,442,564),12,PAPER,HAIR,2); txt(d,(77,530),"Lina Reyes",15,INK)
        rr(d,(58,608,442,669),28,GREEN); txt(d,(250,638),"Save reading",15,PAPER,"medium","mm")
        if t>12.05:
            d.ellipse((382,625,408,651),outline=(218,239,225),width=2); d.line((388,638,395,645,404,631),fill=PAPER,width=3)
        rr(d,(58,705,442,765),15,(238,244,237)); txt(d,(78,726),"Your record stays on this device.",13,GREEN)
    else:
        txt(d,(62,180),"Saved readings",18,INK,"medium"); rr(d,(323,169,438,209),20,GREEN); txt(d,(380,189),"+ Add",13,PAPER,"medium","mm")
        p=ramp(t,12.55,13.); y=round(lerp(222,226,p)); rr(d,(56,y,444,y+90),17,PAPER,(174,211,189),2)
        txt(d,(78,y+13),"Today · 8:42 AM",12,MUTED,"medium"); txt(d,(78,y+40),"132 / 84",23,INK,"bold"); txt(d,(421,y+55),"76 bpm",12,GREEN,"medium","ra")
        for y,date,bp,hr in [(330,"Oct 1 · 7:15 PM","128 / 82","74 bpm"),(434,"Sep 28 · 9:10 AM","136 / 86","78 bpm")]:
            rr(d,(56,y,444,y+88),17,PAPER,HAIR,2); txt(d,(78,y+13),date,12,MUTED,"medium"); txt(d,(78,y+40),bp,23,INK,"bold"); txt(d,(421,y+54),hr,12,GREEN,"medium","ra")
        rr(d,(56,766,444,817),16,MINT); txt(d,(76,783),"Saved on this device",13,GREEN,"medium")
    return im

def bhw(t):
    im=Image.new("RGBA",(1370,700),(0,0,0,0)); d=ImageDraw.Draw(im)
    rr(d,(5,5,1365,695),30,PAPER,(222,229,222),2); rr(d,(5,5,1365,73),30,NAVY); d.rectangle((5,42,1365,73),fill=NAVY)
    for x,c in [(40,(238,148,130)),(67,(241,202,124)),(94,(145,205,163))]: d.ellipse((x,31,x+13,44),fill=c)
    txt(d,(130,23),"Kasigla  /  Health worker",17,PAPER,"medium"); d.rectangle((6,73,270,694),fill=(246,248,244))
    txt(d,(38,105),"PATIENTS",12,MUTED,"medium"); rr(d,(27,137,246,195),14,MINT); txt(d,(47,148),"Lina Reyes",16,GREEN,"medium"); txt(d,(47,174),"SI-0042 · Today",12,GREEN)
    txt(d,(47,224),"Ramon Santos",15,MUTED); txt(d,(47,260),"Marta Dizon",15,MUTED); d.line((270,73,270,694),fill=HAIR,width=2)
    txt(d,(310,110),"Patient record",13,GREEN,"medium"); txt(d,(310,144),"Lina Reyes",28,INK,"bold"); txt(d,(310,190),"SI-0042 · Purok 3, San Isidro",15,MUTED)
    rr(d,(1090,127,1332,178),24,MINT); txt(d,(1211,152),"FOLLOW-UP · TODAY",13,GREEN,"medium","mm"); d.line((310,226,1332,226),fill=HAIR,width=2); txt(d,(310,251),"READING HISTORY",12,GREEN,"medium")
    rows=[("Oct 4 · 8:42 AM","132 / 84","76 bpm","Patient app"),("Oct 1 · 7:15 PM","128 / 82","74 bpm","Patient app"),("Sep 28 · 9:10 AM","136 / 86","78 bpm","BHW visit")]
    for i,(date,bp,hr,source) in enumerate(rows):
        p=ramp(t,14.9+i*.38,15.45+i*.38)
        if p<.01: continue
        target=286+i*78; y=round(target+40*(1-p))
        row_ink=tuple(round(lerp(PAPER[j],INK[j],p)) for j in range(3))
        row_muted=tuple(round(lerp(PAPER[j],MUTED[j],p)) for j in range(3))
        row_green=tuple(round(lerp(PAPER[j],GREEN[j],p)) for j in range(3))
        if i==0: rr(d,(296,y-9,1338,y+62),14,tuple(round(lerp(PAPER[j],MINT[j],p)) for j in range(3)))
        txt(d,(322,y+9),date,16,row_ink,"medium"); txt(d,(754,y+4),bp,22,row_ink,"bold"); txt(d,(960,y+10),hr,15,row_muted); txt(d,(1315,y+12),source,13,row_green,"medium","ra"); d.line((310,y+59,1332,y+59),fill=tuple(round(lerp(PAPER[j],HAIR[j],p)) for j in range(3)),width=1)
    txt(d,(310,542),"VISIT CONTEXT",12,GREEN,"medium"); rr(d,(310,570,1332,638),14,(247,248,245),HAIR,1)
    note="Follow-up completed. Patient brought home readings."; n=min(len(note),max(0,int((t-17.)*24))); txt(d,(335,594),note[:n],15,MUTED)
    if 17<t<19.7 and int(t*2)%2==0:
        cx=335+d.textlength(note[:n],font=font(15)); d.rectangle((cx+2,594,cx+4,615),fill=GREEN)
    return im

def summary(t):
    im=Image.new("RGBA",(760,770),(0,0,0,0)); d=ImageDraw.Draw(im)
    rr(d,(4,4,756,766),30,PAPER,(222,229,221),2); rr(d,(4,4,756,130),30,NAVY); d.rectangle((4,98,756,130),fill=NAVY)
    txt(d,(48,40),"VISIT SUMMARY",12,(201,226,211),"medium"); txt(d,(48,69),"For the next RHU visit",25,PAPER,"bold")
    txt(d,(48,166),"PATIENT",12,GREEN,"medium"); txt(d,(48,194),"Lina Reyes · SI-0042",22,INK,"medium"); d.line((48,246,712,246),fill=HAIR,width=2); txt(d,(48,276),"RECENT READINGS",12,GREEN,"medium")
    for i,(date,bp,hr) in enumerate([("Oct 4","132 / 84","76 bpm"),("Oct 1","128 / 82","74 bpm"),("Sep 28","136 / 86","78 bpm")]):
        y=316+i*62
        if ramp(t,20.8+i*.22,21.3+i*.22)<.01: continue
        txt(d,(48,y),date,15,MUTED); txt(d,(270,y-5),bp,21,INK,"bold"); txt(d,(704,y),hr,14,MUTED,anchor="ra"); d.line((48,y+38,712,y+38),fill=HAIR,width=1)
    txt(d,(48,528),"VISIT CONTEXT",12,GREEN,"medium"); rr(d,(48,558,712,628),15,(246,248,244))
    note="Follow-up completed. Patient brought home readings."; n=min(len(note),max(0,int((t-21.5)*20))); txt(d,(70,585),note[:n],14,MUTED)
    rr(d,(48,665,712,728),28,GREEN); txt(d,(380,697),"Summary ready",16,PAPER,"medium","mm")
    if ramp(t,23.,23.7)>.5: d.ellipse((636,681,668,713),outline=(221,240,228),width=2); d.line((643,697,652,705,661,688),fill=PAPER,width=3)
    return im

def heading(canvas,t,kind,start,x,y):
    specs={"patient":("PATIENT + CAREGIVER",["Keep every reading","together."],"Date. Values. Who measured it."),
           "bhw":("BARANGAY HEALTH WORKER",["See the history","at a glance."],"Review readings and add visit context."),
           "summary":("READY FOR THE NEXT VISIT",["Bring the details","that matter."],"Prepare a concise RHU visit summary.")}
    eyebrow,lines,detail=specs[kind]
    exit_at=4.45 if kind=="summary" else 5.2
    opacity=ramp(t,start+.1,start+.48)*(1-ramp(t,start+exit_at,start+exit_at+.35))
    if opacity<=.01:return
    dy=round(lerp(24,0,out(ramp(t,start,start+.6)))); layer=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(layer)
    txt(d,(x,y+dy),eyebrow,15,GREEN,"medium")
    for i,line in enumerate(lines): d.text((x,y+54+i*82+dy),line,font=font(59,"bold"),fill=INK)
    txt(d,(x,y+235+dy),detail,20,MUTED); paste(canvas,layer,0,0,opacity=opacity)

def pointer(canvas,x,y,t):
    d=ImageDraw.Draw(canvas); r=round(12+5*(.5+.5*math.sin(t*8)))
    d.ellipse((x-r,y-r,x+r,y+r),outline=(64,135,112,160),width=2); d.ellipse((x-4,y-4,x+4,y+4),fill=(42,99,83,220))

def music():
    sr=48000; n=int(sr*DURATION); ts=np.arange(n,dtype=np.float32)/sr; audio=np.zeros(n,dtype=np.float32)
    chords=[[130.81,164.81,196.,246.94],[98.,123.47,146.83,196.],[110.,130.81,164.81,196.],[87.31,110.,130.81,174.61]]; beat=60/92
    for bar in range(12):
        start=bar*beat*4; stop=min(DURATION,start+beat*4); a,b=int(start*sr),int(stop*sr); local=ts[a:b]-start; chord=chords[bar%4]
        pad=sum(np.sin(2*np.pi*hz*local+i*.25)/(i+1) for i,hz in enumerate(chord)); env=np.minimum(1,local/.9)*np.minimum(1,(stop-start-local)/.8); audio[a:b]+=pad*env*.030
        notes=[chord[2]*2,chord[1]*2,chord[3]*2,chord[2]*2.5]
        for step in range(8):
            at=start+step*beat/2+(.035 if step%2 else 0); idx=int(at*sr); length=min(int(sr*.65),n-idx)
            if length<=0:continue
            phase=np.arange(length,dtype=np.float32)/sr; hz=notes[step%4]
            bell=np.sin(2*np.pi*hz*phase)+.2*np.sin(2*np.pi*hz*2.01*phase); audio[idx:idx+length]+=bell*np.exp(-phase*5)*np.minimum(1,phase*40)*.017
    audio*=np.minimum(1,ts/1.8)*np.minimum(1,(DURATION-ts)/2.5); stereo=np.column_stack((audio*.93,audio*.87)); pcm=(np.clip(stereo,-.9,.9)*32767).astype(np.int16)
    path=ROOT/"music.wav"
    with wave.open(str(path),"wb") as outwav:
        outwav.setnchannels(2); outwav.setsampwidth(2); outwav.setframerate(sr); outwav.writeframes(pcm.tobytes())
    return path

def frame(t):
    dark=ramp(t,24.8,26.15); canvas=background(t,dark)
    if t<8:
        brand(canvas); p=ramp(t,.2,.75)*(1-ramp(t,3.55,3.92)); layer=Image.new("RGBA",(W,H),(0,0,0,0)); d=ImageDraw.Draw(layer)
        txt(d,(145,244),"BETWEEN CHECKUPS",15,GREEN,"medium"); d.text((145,302),"A reading can",font=font(65,"bold"),fill=INK); d.text((145,386),"get lost.",font=font(65,"bold"),fill=INK); txt(d,(145,494),"Paper notes scatter. Details go missing.",20,MUTED)
        paste(canvas,layer,0,round(22*(1-ramp(t,.1,.75))),opacity=p)
        # Let the problem copy evolve as the paper trail separates.
        q=ramp(t,4.0,4.38)*(1-ramp(t,7.15,7.52))
        if q>.005:
            shift=round(18*(1-ramp(t,4.0,4.38))); second=Image.new("RGBA",(W,H),(0,0,0,0)); sd=ImageDraw.Draw(second)
            txt(sd,(145,244+shift),"THE FOLLOW-UP GAP",15,GREEN,"medium")
            sd.text((145,302+shift),"Notes go missing.",font=font(65,"bold"),fill=INK)
            sd.text((145,386+shift),"History gets scattered.",font=font(58,"bold"),fill=INK)
            txt(sd,(145,494+shift),"Dates and values can be hard to bring along.",20,MUTED)
            paste(canvas,second,0,0,opacity=q)
        for i,(card,x,y,delay) in enumerate([(slip("132 / 84","OCT 4 · 8:42 AM",-4),1120,260,0.),(slip("128 / 82","OCT 1 · 7:15 PM",5),1450,500,3.5)]):
            appear=ramp(t,delay,delay+.7); vanish=1-ramp(t,6.+i*.2,7.9); fy=math.sin(t*1.35+i)*13; fx=math.sin(t*.55+i)*16
            paste(canvas,card,x+fx,y+fy+(1-appear)*30,.98+.015*math.sin(t+i),appear*vanish)
        d=ImageDraw.Draw(canvas)
        for i in range(7):
            a=round(150*(1-ramp(t,3.6+i*.1,6.3+i*.1))); x=1110+i*90; y=795+math.sin(t+i)*12
            d.ellipse((x,y,x+8,y+8),fill=(87,143,116,a))
    # Phone arrives, opens entry, types values, saves, and returns to its dated history.
    pp=ramp(t,6.25,8.)*(1-ramp(t,13.85,14.6))
    if pp>.005:
        collapse=ramp(t,13.85,14.6); x=lerp(lerp(1740,1240,out(ramp(t,6.25,8.))),-600,collapse); y=lerp(108,126,collapse); scale=lerp(.98,.58,collapse)
        sd=ImageDraw.Draw(canvas); sd.ellipse((round(x+48*scale),round(y+826*scale),round(x+454*scale),round(y+858*scale)),fill=(26,48,40,45))
        paste(canvas,phone(t),x,y,scale,pp)
    if 8.65<t<9.3:pointer(canvas,1620,316,t)
    if 11.9<t<12.3:pointer(canvas,1490,764,t)
    if 7.55<=t<14.25:
        heading(canvas,t,"patient",7.55,145,244); saved=ramp(t,12.25,12.7)*(1-ramp(t,13.25,13.8))
        if saved>.02:
            d=ImageDraw.Draw(canvas); rr(d,(145,674,520,728),27,(*MINT,round(250*saved))); txt(d,(174,692),"SAVED ON THIS DEVICE",13,GREEN,"medium")
    # The same readings resolve into a BHW patient history.
    bp=ramp(t,14.1,15.25)*(1-ramp(t,19.8,20.3))
    if bp>.005:
        x=lerp(2030,342,out(ramp(t,14.1,15.25))); y=lerp(340,348,ramp(t,14.1,15.25)); paste(canvas,bhw(t),x,y,lerp(.86,.9,ramp(t,14.1,15.25)),bp)
        if 15.0<t<15.7: pointer(canvas,round(x+160),round(y+167),t)
    if 14.<t<20.3:heading(canvas,t,"bhw",13.85,142,70)
    # Reviewed data reforms into a visit summary panel.
    sp=ramp(t,20.15,21.05)*(1-ramp(t,24.35,24.85))
    if sp>.005:
        x=lerp(1950,710,out(ramp(t,20.15,21.05))); sy=158; sd=ImageDraw.Draw(canvas); sd.ellipse((round(x+55),sy+748,round(x+705),sy+785),fill=(26,48,40,32)); paste(canvas,summary(t),x,sy,lerp(.86,1.,ramp(t,20.15,21.05)),sp)
        if 23.0<t<23.7: pointer(canvas,round(x+670),sy+696,t)
    if 20.1<t<25.:heading(canvas,t,"summary",20.05,154,112)
    # Clean brand close. No narration; the soundtrack is instrumental only.
    if t>=24.8:
        p=ramp(t,25.0,26.2)
        if p>0:
            brand(canvas,826,round(300+100*(1-p)),78,True,42); d=ImageDraw.Draw(canvas)
            d.text((W//2,510),"Care stays close to home.",font=font(45,"medium"),fill=(246,249,245,round(255*p)),anchor="mm")
            d.text((W//2,582),"A clearer health record between visits.",font=font(22),fill=(205,224,214,round(255*p)),anchor="mm")
            rr(d,(W//2-210,660,W//2+210,716),28,(*TEAL,round(255*p))); txt(d,(W//2,688),"kasigla.kuyacarlo.dev",16,INK,"medium","mm")
    d=ImageDraw.Draw(canvas); track=(*mixcolor((224,231,223),(56,79,70),dark),255); ink=(*mixcolor(GREEN,TEAL,dark),255)
    d.rounded_rectangle((100,1008,1820,1016),radius=4,fill=track); d.rounded_rectangle((100,1008,100+round(1720*t/DURATION),1016),radius=4,fill=ink)
    return canvas.convert("RGB")

def main():
    FRAMES.mkdir(parents=True,exist_ok=True)
    for i in range(round(FPS*DURATION)):
        frame(i/FPS).save(FRAMES/f"frame-{i:04}.jpg",quality=93,optimize=False)
    music_path=music()
    subprocess.run(["ffmpeg","-hide_banner","-loglevel","error","-y","-framerate",str(FPS),"-i",str(FRAMES/"frame-%04d.jpg"),"-i",str(music_path),"-t",str(DURATION),"-c:v","libx264","-preset","slow","-crf","18","-pix_fmt","yuv420p","-c:a","aac","-b:a","160k","-shortest","-movflags","+faststart",str(ROOT/"kasigla-explainer-30s.mp4")],check=True)
    music_path.unlink(missing_ok=True); shutil.rmtree(FRAMES,ignore_errors=True)

if __name__=="__main__": main()
