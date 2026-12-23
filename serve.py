#!/usr/bin/env python3
"""Static server with clean URLs, mirroring the original site's /radar and /ronie routes."""
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.abspath(__file__))
CLEAN = {'/radar': 'index.html', '/ronie': 'index.html'}


class Handler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        path = self.path.split('?', 1)[0].rstrip('/')
        if path in CLEAN and not os.path.exists(os.path.join(ROOT, path.lstrip('/'))):
            self.path = '/' + CLEAN[path]
        super().do_GET()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 12000
    ThreadingHTTPServer(('0.0.0.0', port), Handler).serve_forever()
