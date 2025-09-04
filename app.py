from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Simpan catatan di memory (sementara)
notes = []
counter = 0  # auto increment id

@app.route("/")
def home():
    return "API Catatan Flask aktif! 🚀 Coba akses /notes"

@app.route("/notes", methods=["GET"])
def get_notes():
    return jsonify(notes)

@app.route("/notes", methods=["POST"])
def add_note():
    global counter
    data = request.get_json()
    new_note = {
        "id": counter,
        "title": data.get("title", ""),
        "content": data.get("content", "")
    }
    notes.append(new_note)
    counter += 1
    return jsonify(new_note), 201

@app.route("/notes/<int:note_id>", methods=["PUT"])
def edit_note(note_id):
    data = request.get_json()
    for note in notes:
        if note["id"] == note_id:
            note["title"] = data.get("title", note["title"])
            note["content"] = data.get("content", note["content"])
            return jsonify({"message": "Catatan diperbarui!"})
    return jsonify({"error": "Catatan tidak ditemukan"}), 404

@app.route("/notes/<int:note_id>", methods=["DELETE"])
def delete_note(note_id):
    global notes
    notes = [note for note in notes if note["id"] != note_id]
    return jsonify({"message": "Catatan dihapus!"}), 200

if __name__ == "__main__":
    app.run(debug=True)