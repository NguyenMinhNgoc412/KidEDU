import json
import subprocess
import wave
from pathlib import Path
root = Path.cwd()
source = root / 'content-candidates/vocabulary-v1'
catalog = json.loads((source / 'catalog.json').read_text(encoding='utf-8'))
def create(path, word):
    path.parent.mkdir(parents=True, exist_ok=True)
    if not path.exists():
        subprocess.run(['espeak-ng','-v','vi','-s','140','-w',str(path),'--stdin'],
            input=word.encode('utf-8'), check=True)
    with wave.open(str(path)) as wav:
        assert wav.getnchannels() == 1 and wav.getnframes() > 1000
seen = set()
for topic in catalog['topics']:
    for entry in topic['entries']:
        name = entry.get('candidateAudio')
        if name and name not in seen:
            create(source / name, entry.get('spokenText', entry['label']).lower())
            seen.add(name)
pilot = {'bong':'bóng','gau':'gấu','xe':'xe','banh':'bánh','sua':'sữa','ly':'ly',
         'meo':'mèo','cho':'chó','ca':'cá','me':'mẹ','chim':'chim','ba':'ba',
         'vit':'vịt','lon':'lợn','bo':'bò','tho':'thỏ'}
for key, word in pilot.items():
    create(root / 'assets/vocabulary-fixtures' / (key + '-vi.wav'), word)
animals = catalog['topics'][0]['entries']
for entry in animals:
    key = entry['localFixture']['lessonId'].removeprefix('fixture_lesson_animal_')
    create(root / 'assets/vocabulary-fixtures' / (key + '-choose-vi.wav'),
           'Tìm hình con ' + entry['label'].lower() + '.')
produce = catalog['topics'][1]['entries']
for entry in produce:
    key = entry['localFixture']['lessonId'].removeprefix('fixture_lesson_produce_')
    create(root / 'assets/vocabulary-fixtures' / ('produce-' + key + '-choose-vi.wav'),
           'Tìm hình ' + entry['label'].lower() + '.')
print(len(seen), 'unique candidate audio files;', len(pilot) + len(animals) + len(produce), 'bundled local fixtures')

for topic in catalog['topics'][2:-1]:
    for entry in topic['entries']:
        label = entry.get('spokenText', entry['label']).lower()
        transcript = ('Tìm ' if label.startswith('hình ') else 'Tìm hình ') + label + '.'
        if entry['id'] == 'topic-03-12':
            transcript = 'Chọn hình tròn.'
        create(root / 'assets/vocabulary-fixtures/catalog' / (entry['id'] + '.wav'), transcript)
print('580 expanded Vietnamese instructions; generate the 20 local English clips separately')
