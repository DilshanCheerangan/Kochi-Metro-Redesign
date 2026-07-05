import urllib.request
import urllib.parse
import json
import re

def search_ddg_image(query):
    try:
        url = 'https://duckduckgo.com/?q=' + urllib.parse.quote(query) + '&t=h_&iar=images&iax=images&ia=images'
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        res = urllib.request.urlopen(req)
        html = res.read().decode('utf-8')
        vqd = re.search(r'vqd=([\d-]+)', html).group(1)
        
        search_url = 'https://duckduckgo.com/i.js?l=us-en&o=json&q=' + urllib.parse.quote(query) + '&vqd=' + vqd + '&f=,,,size:Large,,'
        req = urllib.request.Request(search_url, headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'})
        res = urllib.request.urlopen(req)
        data = json.loads(res.read().decode('utf-8'))
        return data['results'][0]['image']
    except Exception as e:
        return str(e)

print("Metro:", search_ddg_image("Kochi Metro train beautiful high res -logo"))
print("Water:", search_ddg_image("Kochi water metro boat high res -logo"))
print("Bus:", search_ddg_image("Kochi metro feeder bus electric -logo"))
