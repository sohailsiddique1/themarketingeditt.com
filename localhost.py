from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser
site = Path(__file__).with_name("code.html")
if not site.is_file():
    input("Place this launcher next to code.html and run again. Press Enter to exit.")
    raise SystemExit
class Page(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?")[0] not in ("/", "/code.html"):
            return self.send_error(404)
        content = site.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(content)))
        self.end_headers()
        self.wfile.write(content)
with ThreadingHTTPServer(("127.0.0.1", 3000), Page) as server:
    print("http://localhost:3000/   Press Ctrl+C to stop.")
    webbrowser.open("http://localhost:3000/")
    server.serve_forever()
