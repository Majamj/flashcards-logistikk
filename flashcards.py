
from flask import Flask, jsonify, send_from_directory
import os

app = Flask(__name__)


# Leser begrepene fra tekstfilen
def load_cards():

    cards = []

    with open("begreper.txt", "r", encoding="utf-8") as file:

        for line in file:

            line = line.strip()

            if not line or "-" not in line:
                continue

            question, answer = line.split("-", 1)

            cards.append({
                "question": question.strip(),
                "answer": answer.strip()
            })

    return cards


# Sender nettsiden
@app.route("/")
def home():
    return send_from_directory(".", "index.html")


# Sender CSS og JavaScript
@app.route("/<path:filename>")
def files(filename):
    return send_from_directory(".", filename)


# Sender flashcards til JavaScript
@app.route("/api/cards")
def get_cards():
    return jsonify(load_cards())


# Starter serveren
if __name__ == "__main__":
    app.run(debug=True)
