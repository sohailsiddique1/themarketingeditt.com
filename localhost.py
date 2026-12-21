from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import webbrowser

os.chdir(Path(__file__).resolve().parent)
class Page(SimpleHTTPRequestHandler):
    def do_GET(self):
        root = self.path.split('?')[0]
        if root == '/':
            self.path = '/code.html'
        elif root not in ('/code.html','/robots.txt','/sitemap.xml') and not Path(self.translate_path(root)).resolve().is_relative_to(Path('assets').resolve()):
            return self.send_error(404)
        super().do_GET()

with ThreadingHTTPServer(('127.0.0.1',3000),Page) as server:
    webbrowser.open('http://localhost:3000/')
    server.serve_forever()
