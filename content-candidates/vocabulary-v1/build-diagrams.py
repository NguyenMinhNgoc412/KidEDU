"""Build deterministic illustrations where pixels carry mathematical meaning."""
from pathlib import Path
import math
from PIL import Image, ImageDraw, ImageFont

OUT = Path("assets/vocabulary-fixtures/catalog")
OUT.mkdir(parents=True, exist_ok=True)
SIZE = 400
PAPER, INK, ACCENT = "#fff4dd", "#253748", "#3b8069"
BLUE, GOLD, RED = "#4084b4", "#e3a230", "#cd624d"
FONTS = [Path("C:/Windows/Fonts/arialbd.ttf"), Path("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf")]

def canvas():
    image = Image.new("RGB", (SIZE, SIZE), PAPER)
    return image, ImageDraw.Draw(image)

def label(draw, text, y=200, size=88):
    path = next((path for path in FONTS if path.is_file()), None)
    font = ImageFont.truetype(str(path), size) if path else ImageFont.load_default(size=size)
    draw.text((200, y), text, font=font, fill=INK, anchor="mm", align="center")

def block(draw, x, y, w=64, h=None, color=ACCENT):
    draw.rounded_rectangle((x, y, x+w, y+(h or w)), 13, fill=color)

def dot(draw, x, y, size=22, color=ACCENT):
    draw.ellipse((x-size,y-size,x+size,y+size), fill=color, outline=INK, width=2)

def dots(draw, n, cx=200, y=240, color=ACCENT, columns=5, gap=50):
    for i in range(n):
        width = min(columns,n-i//columns*columns)
        dot(draw, cx+(i%columns-(width-1)/2)*gap, y+(i//columns)*55, 18, color)

def arrow(draw, x1, y1, x2, y2, color=INK):
    draw.line((x1,y1,x2,y2), fill=color, width=7)
    direction = math.atan2(y2-y1,x2-x1)
    points = [(x2,y2)] + [
        (x2-24*math.cos(direction+a),y2-24*math.sin(direction+a)) for a in (-.65,.65)
    ]
    draw.polygon(points, fill=color)

def save(image, topic, index):
    image.save(OUT/f"topic-{topic:02}-{index:02}.jpg", quality=90, optimize=True)

colors = ["#ce3c42","#ffd542","#379b4f","#267bd5","#ef851e","#8153ac",
          "#ed89b0","#ffffff","#21242a","#875633","#9099a2"]
for index in range(1,21):
    image,d = canvas()
    if index <= len(colors):
        d.rounded_rectangle((55,55,345,345),32,fill=colors[index-1],outline=INK,width=3)
    else:
        shape = index-12
        if shape == 0: d.ellipse((83,83,317,317),fill=BLUE)
        elif shape == 1: d.rectangle((88,88,312,312),fill=ACCENT)
        elif shape == 2: d.polygon([(200,69),(72,316),(328,316)],fill=GOLD)
        elif shape == 3: d.rectangle((60,119,340,281),fill=BLUE)
        elif shape == 4:
            d.ellipse((91,94,216,220),fill=RED)
            d.ellipse((184,94,309,220),fill=RED)
            d.polygon([(94,164),(306,164),(200,315)],fill=RED)
        elif shape == 5:
            points=[]
            for n in range(10):
                angle=math.pi*(n/5-.5)
                radius=132 if n%2==0 else 58
                points.append((200+radius*math.cos(angle),206+radius*math.sin(angle)))
            d.polygon(points,fill=GOLD)
        elif shape == 6: d.ellipse((64,111,336,289),fill=BLUE)
        elif shape == 7: d.polygon([(200,63),(328,200),(200,337),(72,200)],fill=ACCENT)
        elif shape == 8: d.pieslice((63,98,337,372),180,360,fill=GOLD)
    save(image,3,index)

for index in range(1,21):
    image,d = canvas()
    if index <= 11:
        count=index-1
        label(d,str(count),138,112)
        if count: dots(d,count,y=238)
        else: d.rounded_rectangle((105,221,295,300),16,outline=ACCENT,width=5)
    elif index in (12,13):
        dots(d,10 if index==12 else 2,y=165)
    elif index in (14,15):
        label(d,"+" if index==14 else "−",144,105)
        dots(d,3,cx=105,y=236,columns=2,gap=45)
        arrow(d,180,239,231,239)
        dots(d,4 if index==14 else 2,cx=292,y=236,columns=2,gap=45)
    elif index==16:
        dots(d,3,cx=106,y=164,columns=2,gap=43)
        dots(d,3,cx=295,y=164,columns=2,gap=43)
        label(d,"=",235)
    elif index in (17,18):
        dot(d,200,200,126 if index==17 else 45,BLUE)
    else:
        block(d,46 if index==19 else 126,178,308 if index==19 else 148,44,ACCENT)
    save(image,8,index)

for index in range(1,21):
    image,d=canvas()
    if index in (1,2,3,4):
        block(d,153,153,94,color=BLUE)
        x,y=[(200,86),(200,314),(86,200),(314,200)][index-1]
        dot(d,x,y,29,GOLD)
    elif index in (5,6):
        block(d,148,142,103,color=BLUE)
        dot(d,234 if index==5 else 157,245 if index==5 else 146,37,GOLD)
        if index==6: block(d,148,142,103,color=BLUE)
    elif index in (7,8):
        d.rounded_rectangle((95,94,305,306),25,outline=BLUE,width=9)
        dot(d,200 if index==7 else 345,200,28,GOLD)
    elif index in (9,10):
        block(d,53,165,66,color=BLUE)
        dot(d,170 if index==9 else 336,200,28,GOLD)
    elif index in (11,12):
        block(d,145,58 if index==11 else 210,110,259 if index==11 else 107,BLUE)
    elif index in (13,14):
        high,low=120,262
        ys=(low,high) if index==13 else (high,low)
        d.line((81,ys[0],319,ys[1]),fill=INK,width=9)
        block(d,53,ys[0]-60,57,color=BLUE)
        block(d,290,ys[1]-60,57,color=GOLD)
        d.polygon([(199,191),(153,313),(247,313)],fill=ACCENT)
    elif index in (15,16):
        dot(d,120,176,45,BLUE)
        if index==15: dot(d,281,176,45,BLUE)
        else: block(d,235,131,90,color=GOLD)
        label(d,"=" if index==15 else "≠",292,86)
    elif index==17:
        d.line((200,72,200,329),fill=INK,width=5)
        d.polygon([(177,95),(177,305),(62,197)],fill=ACCENT)
        d.polygon([(223,95),(223,305),(338,197)],fill=ACCENT)
    elif index==18:
        for n in range(3): block(d,57+n*105,233-n*42,58,58,BLUE)
        arrow(d,68,336,317,336)
    elif index==19:
        for n in range(6):
            if n%2: dot(d,64+n*54,200,20,GOLD)
            else: block(d,45+n*54,181,38,color=BLUE)
    else:
        d.rounded_rectangle((34,105,190,295),18,outline=BLUE,width=5)
        d.rounded_rectangle((210,105,366,295),18,outline=ACCENT,width=5)
        for x in (80,145):
            dot(d,x,200,24,BLUE)
        for x in (255,320):
            block(d,x-22,178,44,color=ACCENT)
    save(image,24,index)

math_labels = [
    ("2 + 1 = 3",""),("3 − 1 = 2",""),("2 × 3 = 6",""),("6 ÷ 2 = 3",""),
    ("2 • 4 • 6",""),("1 • 3 • 5",""),("10 + 2","2"),("10 + 2","10"),
    ("100 + 20 + 3","100"),("2 + 3 = 5","5"),("7 − 3 = 4","4"),("2 × 3 = 6","6"),
    ("8 ÷ 2 = 4","4")
]
for index in range(1,21):
    image,d=canvas()
    if index<=len(math_labels):
        first,second=math_labels[index-1]
        label(d,first,155 if second else 200,43)
        if second: label(d,second,247,88)
    elif index==14:
        d.line((80,200,320,200),fill=BLUE,width=10)
        dot(d,80,200,12,INK)
        dot(d,320,200,12,INK)
    elif index==15: dot(d,200,200,16,INK)
    elif index==16:
        d.line((111,93,111,290,314,290),fill=BLUE,width=10)
        d.arc((77,221,178,322),270,360,fill=RED,width=7)
    elif index==17:
        d.rectangle((85,100,315,300),outline=ACCENT,width=11)
        d.rectangle((97,112,303,288),fill="#f1e3cb")
    elif index==18:
        block(d,65,146,270,82,GOLD)
        for x in range(85,320,20):
            d.line((x,150,x,184 if x%40==5 else 172),fill=INK,width=3)
    elif index==19:
        d.arc((96,104,302,310),180,360,fill=ACCENT,width=14)
        d.line((199,207,243,162),fill=RED,width=8)
        block(d,85,225,230,67,BLUE)
    else:
        d.rectangle((130,81,270,305),outline=BLUE,width=9)
        d.rectangle((140,176,260,295),fill="#76bed1")
        for y in range(112,276,29):
            d.line((223,y,266,y),fill=INK,width=4)
    save(image,30,index)
def short_text(d, text, x, y, size=34):
    path = next((path for path in FONTS if path.is_file()), None)
    font = ImageFont.truetype(str(path), size) if path else ImageFont.load_default(size=size)
    d.text((x,y),text,font=font,fill=INK,anchor="mm")

# Exact weekday labels in Vietnamese, including Saturday/Sunday.
for index in range(15,21):
    image,d=canvas()
    d.rounded_rectangle((40,117,360,288),24,fill="#fffaf0",outline=INK,width=3)
    d.rounded_rectangle((40,117,360,160),13,fill=RED)
    for day,text in enumerate(("T2","T3","T4","T5","T6","T7","CN")):
        x=66+45*day
        if day == index-15 or (index==20 and day==6):
            d.rounded_rectangle((x-21,188,x+21,248),10,fill="#ffcf78",outline=INK,width=3)
        short_text(d,text,x,219,24)
    save(image,17,index)

image,d=canvas()
for x,color,value in [(103,"#ffcf78","5.000 ₫"),(295,"#a6ceb3","10.000 ₫")]:
    dot(d,x,200,86,color)
    short_text(d,value,x,200,29)
save(image,28,3)

for index, words in {4:("a","à","á","ả","ã","ạ"),13:("ba","bố"),14:("cao","thấp")}.items():
    image,d=canvas()
    if index==4:
        for n,word in enumerate(words):
            x,y=95+105*(n%3),145+110*(n//3)
            d.rounded_rectangle((x-39,y-38,x+39,y+38),12,fill="#a6ceb3")
            short_text(d,word,x,y,47)
    else:
        for x,word in zip((103,298),words):
            d.rounded_rectangle((x-76,149,x+76,248),18,fill="#ffdb9e")
            short_text(d,word,x,201,42)
        short_text(d,"=" if index==13 else "↔",200,200,37)
    save(image,31,index)
print("90 deterministic illustrations")
