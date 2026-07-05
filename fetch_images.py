import urllib.request
import json

def get_wiki_image(title):
    url = f"https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&titles={title}&pithumbsize=800&format=json"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        response = urllib.request.urlopen(req)
        data = json.loads(response.read().decode('utf-8'))
        pages = data['query']['pages']
        for page_id in pages:
            if 'thumbnail' in pages[page_id]:
                return pages[page_id]['thumbnail']['source']
    except Exception as e:
        return None

print("Kochi Metro:", get_wiki_image("Kochi_Metro"))
print("Kochi Water Metro:", get_wiki_image("Kochi_Water_Metro"))
print("KSRTC:", get_wiki_image("Kerala_State_Road_Transport_Corporation"))
