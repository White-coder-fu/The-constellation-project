from transformers import pipeline
import json
from tqdm import tqdm

with open("../stats.json","r",encoding="utf8") as f:
    chats = json.load(f)

classifier = pipeline(
    "text-classification",
    model="SamLowe/roberta-base-go_emotions",
    top_k=None
)

score_mlt = {
    "love":1,
    "excitement":0.96,
    "romance":0.94,
    "caring":0.9,
    "joy":0.81,
    "amusement":0.78,
    "desire":0.75,
    "admiration":0.71,
    "optimism":0.69,
    "approval":0.63,
    "relief":0.5,
    "pride":0.45,
    "gratitude":0.52,

    "sadness":-1,
    "anger":-0.96,
    "annoyance":-0.94,
    "disappointment":-0.9,
    "grief":-0.81,
    "remorse":-0.78,
    "fear":-0.75,
    "disgust":-0.62,
    "nervousness":-0.6,
    "disapproval":-0.5,
    "embarrassment":-0.42,

    "confusion":-0.2,
    "curiosity":0.4,
    "realization":0.1,
    "surprise":0.5,

    "neutral" : 0
    

        
}


allMessages = chats['allMessages']


score=0
batch_size = 64

for i in tqdm(range(0, len(allMessages), batch_size)):

    batch = [
        m["message"]
        for m in allMessages[i:i+batch_size]
    ]

    result = classifier(
        batch,
        truncation=True,
        batch_size=batch_size
    )

    # process results...
    for items in result[0]:
        score+=score_mlt[items['label']]*items['score']
    dominantemotion = result[0][0]['label']

    
    allMessages[i]['score']=score
    allMessages[i]['dominantemotion']=dominantemotion
    i=i+1

print(allMessages)







with open("../src/emotions.json","w",encoding="utf8") as f:
    json.dump(allMessages,f,indent=4)
