from flask import Flask, render_template, send_from_directory
from pathlib import Path

app = Flask(__name__, static_folder="static", template_folder="templates")

@app.get("/")
def home():
    return render_template("index.html")

@app.get("/manifest.json")
def manifest():
    return send_from_directory("static", "manifest.json", mimetype="application/manifest+json")

@app.get("/sw.js")
def service_worker():
    response = send_from_directory("static", "sw.js", mimetype="application/javascript")
    response.headers["Service-Worker-Allowed"] = "/"
    return response

if __name__ == "__main__":
    # Run locally with: python app.py
    app.run(host="0.0.0.0", port=5000, debug=False)
