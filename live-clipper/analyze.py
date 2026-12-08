import json,re,collections
REC=1795078461
cnt=collections.Counter(); n=0; emo=collections.Counter()
for line in open('chat/chat.live_chat.json.part',encoding='utf8'):
    try: d=json.loads(line)
    except: continue
    for a in d.get('replayChatItemAction',{}).get('actions',[]):
        it=a.get('addChatItemAction',{}).get('item',{}).get('liveChatTextMessageRenderer')
        if not it: continue
        t=int(it['timestampUsec'])/1e6-REC
        if 0<=t<600:
            cnt[int(t)]+=1; n+=1
print('msgs in window',n)
# audio
r=[float(m) if m!='-inf' else -60 for m in re.findall(r'RMS_level=(-?[\d.]+|-inf)',open('rec/rms.txt').read())]
def smooth(x,w=5): return [sum(x[max(0,i-w):i+w+1])/len(x[max(0,i-w):i+w+1]) for i in range(len(x))]
c=smooth([cnt[i] for i in range(600)]); a=smooth(r[:600])
def norm(x):
    lo,hi=min(x),max(x); return [(v-lo)/(hi-lo+1e-9) for v in x]
cn,an=norm(c),norm(a)
sc=[0.5*cn[i]+0.5*an[i] for i in range(600)]
picks=[]
for i in sorted(range(600),key=lambda i:-sc[i]):
    if 10<=i<=590 and all(abs(i-p)>=45 for p,_ in picks): picks.append((i,sc[i]))
    if len(picks)==5: break
for p,s in sorted(picks): print(p,round(s,2),'chat/s',round(c[p],1),'rms',round(a[p],1))
json.dump(sorted(p for p,_ in picks),open('picks.json','w'))
