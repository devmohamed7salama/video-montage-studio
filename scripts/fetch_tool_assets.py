import urllib.request
import json
import re
import os

headers = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'}

def fetch_info():
    default_branch = 'master'
    try:
        req = urllib.request.Request('https://api.github.com/repos/anefzaoui/misterdownloadmanager', headers=headers)
        with urllib.request.urlopen(req) as resp:
            data = json.loads(resp.read().decode('utf-8'))
            print('Repo:', data.get('full_name'))
            print('Stars:', data.get('stargazers_count'))
            print('Description:', data.get('description'))
            default_branch = data.get('default_branch', 'master')
            print('Branch:', default_branch)
    except Exception as e:
        print('API Error:', e)

    readme_urls = [
        f'https://raw.githubusercontent.com/anefzaoui/misterdownloadmanager/{default_branch}/README.md',
        'https://raw.githubusercontent.com/anefzaoui/misterdownloadmanager/main/README.md',
        'https://raw.githubusercontent.com/anefzaoui/misterdownloadmanager/master/README.md'
    ]

    readme = ""
    for r_url in readme_urls:
        try:
            req = urllib.request.Request(r_url, headers=headers)
            with urllib.request.urlopen(req) as resp:
                readme = resp.read().decode('utf-8')
                print(f'Successfully read README from {r_url} (length {len(readme)})')
                break
        except Exception as e:
            continue

    if readme:
        os.makedirs("scratch", exist_ok=True)
        with open("scratch/mdm_readme.md", "w", encoding="utf-8") as f:
            f.write(readme)
            
        imgs = re.findall(r'!\[.*?\]\((.*?)\)', readme) + re.findall(r'<img.*?src=["\'](.*?)["\']', readme)
        print('Found images:', imgs)
        
        # Download images into public/assets/
        os.makedirs("public/assets", exist_ok=True)
        for i, img_path in enumerate(imgs):
            if not img_path.startswith('http'):
                full_img_url = f'https://raw.githubusercontent.com/anefzaoui/misterdownloadmanager/{default_branch}/{img_path}'
            else:
                full_img_url = img_path
            print(f'Downloading {full_img_url}...')
            try:
                filename = os.path.basename(img_path.split('?')[0])
                if not filename or len(filename) > 50:
                    filename = f"mdm_asset_{i+1}.png"
                local_dest = os.path.join("public/assets", f"mdm_{filename}")
                req = urllib.request.Request(full_img_url, headers=headers)
                with urllib.request.urlopen(req) as r, open(local_dest, "wb") as f_out:
                    f_out.write(r.read())
                print(f'Saved to {local_dest}')
            except Exception as ex:
                print(f'Failed to download {img_path}: {ex}')

if __name__ == "__main__":
    fetch_info()
