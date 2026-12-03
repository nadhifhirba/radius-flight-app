from http.server import BaseHTTPRequestHandler
import json
import os


class handler(BaseHTTPRequestHandler):
    def do_GET(self):
        body = (
            "window.SUPABASE_URL = %s;\n"
            "window.SUPABASE_ANON_KEY = %s;\n"
            "window.GOOGLE_CLIENT_ID = %s;\n"
        ) % (
            json.dumps(os.environ.get("SUPABASE_URL", "")),
            json.dumps(os.environ.get("SUPABASE_ANON_KEY", "")),
            json.dumps(os.environ.get("GOOGLE_CLIENT_ID", "")),
        )
        payload = body.encode()
        self.send_response(200)
        self.send_header("Content-Type", "application/javascript; charset=utf-8")
        self.send_header("Cache-Control", "public, max-age=300")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(payload)

    def log_message(self, format, *args):
        pass
