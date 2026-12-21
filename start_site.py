import sys, webbrowser, zipfile, tempfile
from pathlib import Path
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import quote

def run(path):
    with tempfile.TemporaryDirectory() as folder, zipfile.ZipFile(path) as archive:
        pages = [p for p in archive.namelist() if p.lower().endswith('.html') and '__MACOSX' not in p]
        if not pages:
            sys.exit("No HTML pages found in this ZIP.")
        pages.sort(key=lambda p: ('home' not in p.lower(), Path(p).name != 'index.html', len(p)))
        archive.extractall(folder)
        class Site(SimpleHTTPRequestHandler):
            def do_GET(self):
                if self.path == '/':
                    self.send_response(302)
                    self.send_header('Location','/'+quote(pages[0].lstrip('/')))
                    self.end_headers()
                else:
                    super().do_GET()
        with ThreadingHTTPServer(('127.0.0.1',3000),partial(Site,directory=folder)) as server:
            url='http://localhost:3000/'
            print(url, 'Press Ctrl+C to stop.',flush=True)
            for page in pages:
                print(url+quote(page))
            webbrowser.open(url)
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass

if __name__ == '__main__':
    if len(sys.argv)>1:
        path=sys.argv[1]
    else:
        from tkinter import Tk, filedialog
        Tk().withdraw()
        path=filedialog.askopenfilename(title='Choose your Stitch ZIP',filetypes=[('ZIP','*.zip')])
    if path:
        run(path)
