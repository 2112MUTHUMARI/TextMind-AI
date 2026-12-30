
from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import os
import re

from text_analyzer import analyze_text

app = Flask(__name__)
CORS(app, origins=["http://localhost:5173", "http://127.0.0.1:5173", "https://text-mind-ai-xq8b.vercel.app"])

MODEL_PATH = "mood_model.pkl"

if not os.path.exists(MODEL_PATH):
    raise FileNotFoundError("Run train_model.py first.")

model = joblib.load(MODEL_PATH)


# ------------------------------------------------
# EMOTION KEYWORDS AND PHRASES
# ------------------------------------------------

EMOTIONS = {

    "Angry": {
        "words": [
            "angry", "furious", "enraged", "irritated",
            "annoyed", "outraged", "livid", "infuriated",
            "mad", "resentful", "hostile", "irritating"
        ],
        "phrases": [
            "unfair decision",
            "this is unfair",
            "makes me angry",
            "feel so angry",
            "i hate this situation",
            "cannot tolerate this",
            "can't tolerate this",
            "fed up with this",
            "lost my temper"
        ]
    },

    "Anxious": {
        "words": [
            "anxious", "anxiety", "worried", "worry",
            "worries", "worrying", "nervous",
            "overthinking", "overthink", "uneasy",
            "restless", "panicking", "panic"
        ],
        "phrases": [
            "cannot relax",
            "can't relax",
            "cannot stop worrying",
            "can't stop worrying",
            "keep worrying",
            "worried about my future",
            "nervous about my future",
            "afraid i might fail",
            "what if something goes wrong"
        ]
    },

    "Happy": {
        "words": [
            "happy", "happiness", "joyful", "cheerful",
            "delighted", "glad", "smiling", "pleased",
            "content", "blissful"
        ],
        "phrases": [
            "wonderful day",
            "feeling great",
            "full of joy",
            "made me happy",
            "so happy",
            "best day ever"
        ]
    },

    "Sad": {
        "words": [
            "sad", "unhappy", "miserable", "heartbroken",
            "depressed", "sorrowful", "upset", "crying",
            "tearful", "grieving"
        ],
        "phrases": [
            "feel like crying",
            "feeling down",
            "broken heart",
            "miss my friend",
            "lost someone",
            "nothing feels good"
        ]
    },

    "Excited": {
        "words": [
            "excited", "thrilled", "eager", "enthusiastic",
            "energetic", "pumped", "overjoyed"
        ],
        "phrases": [
            "cannot wait",
            "can't wait",
            "looking forward to",
            "so excited",
            "counting down the days",
            "really looking forward"
        ]
    },

    "Bored": {
        "words": [
            "bored", "boring", "uninterested",
            "uninteresting", "dull", "monotonous"
        ],
        "phrases": [
            "nothing to do",
            "nothing interesting",
            "tired of doing the same thing",
            "have nothing interesting to do"
        ]
    },

    "Fearful": {
        "words": [
            "scared", "frightened", "terrified",
            "fearful", "afraid", "horrified"
        ],
        "phrases": [
            "scared of the dark",
            "afraid of being alone",
            "fear for my life",
            "feeling unsafe"
        ]
    },

    "Calm": {
        "words": [
            "calm", "peaceful", "relaxed",
            "serene", "tranquil", "composed"
        ],
        "phrases": [
            "peaceful and relaxed",
            "inner peace",
            "feel at peace",
            "calm and relaxed",
            "nothing can disturb my inner peace",
            "free from stress"
        ]
    },

    "Confused": {
        "words": [
            "confused", "puzzled", "uncertain",
            "bewildered", "perplexed", "unsure"
        ],
        "phrases": [
            "do not understand",
            "don't understand",
            "cannot figure out",
            "can't figure out",
            "what is happening",
            "not sure what to do"
        ]
    },

    "Surprised": {
        "words": [
            "surprised", "astonished", "amazed",
            "shocked", "stunned", "unexpected"
        ],
        "phrases": [
            "never expected",
            "cannot believe it",
            "can't believe it",
            "out of nowhere",
            "caught me by surprise"
        ]
    },

    "Hopeful": {
        "words": [
            "hopeful", "optimistic", "hope",
            "promising", "confident"
        ],
        "phrases": [
            "believe in a better future",
            "things will get better",
            "looking forward to a better future",
            "never lose hope",
            "there is still hope"
        ]
    },

    "Lonely": {
        "words": [
            "lonely", "loneliness", "isolated",
            "abandoned", "leftout"
        ],
        "phrases": [
            "feel alone",
            "all by myself",
            "nobody understands me",
            "no one is there for me",
            "even when everyone is around me"
        ]
    },

    "Grateful": {
        "words": [
            "grateful", "thankful", "appreciative",
            "blessed", "gratitude"
        ],
        "phrases": [
            "thank you for everything",
            "thankful for my family",
            "grateful for everything",
            "appreciate your support"
        ]
    },

    "Frustrated": {
        "words": [
            "frustrated", "frustrating", "helpless",
            "stuck", "discouraged"
        ],
        "phrases": [
            "nothing is working",
            "tried everything",
            "cannot get this done",
            "can't get this done",
            "despite trying",
            "keep making mistakes"
        ]
    },

    "Disappointed": {
        "words": [
            "disappointed", "disappointing",
            "dissatisfied", "letdown"
        ],
        "phrases": [
            "expected better",
            "not what i expected",
            "fell short of my expectations",
            "let me down"
        ]
    },

    "Proud": {
        "words": [
            "proud", "accomplished", "successful",
            "achievement"
        ],
        "phrases": [
            "proud of myself",
            "achieved my goal",
            "worked hard and succeeded",
            "made my family proud"
        ]
    },

    "Guilty": {
        "words": [
            "guilty", "regretful", "remorseful",
            "ashamed", "sorry"
        ],
        "phrases": [
            "feel guilty",
            "i regret",
            "my mistake hurt",
            "should not have done that",
            "wish i had not"
        ]
    },

    "Jealous": {
        "words": [
            "jealous", "envy", "envious",
            "resentful"
        ],
        "phrases": [
            "wish i had what they have",
            "envy my friend's success",
            "jealous of my friend",
            "cannot stand their success"
        ]
    },

    "Loved": {
        "words": [
            "loved", "love", "affection",
            "cared", "cherished", "adored"
        ],
        "phrases": [
            "feel loved",
            "feel cared for",
            "surrounded by love",
            "family makes me feel loved",
            "someone cares about me"
        ]
    },

    "Curious": {
        "words": [
            "curious", "wondering", "interested",
            "fascinated", "inquisitive"
        ],
        "phrases": [
            "want to understand",
            "want to know",
            "how does this work",
            "interested in learning",
            "eager to learn",
            "have many questions"
        ]
    }
}


# ------------------------------------------------
# NEGATION CHECK
# ------------------------------------------------

NEGATIONS = {
    "not", "never", "no", "without", "isn't",
    "wasn't", "aren't", "don't", "doesn't",
    "didn't", "cannot", "can't"
}


def is_negated(text, start_position):
    previous_text = text[:start_position].split()
    previous_words = previous_text[-3:]

    return any(
        word.strip(".,!?;:") in NEGATIONS
        for word in previous_words
    )


# ------------------------------------------------
# EMOTION DETECTION
# ------------------------------------------------

def detect_mood(text):

    text = text.lower().strip()
    scores = {}

    for emotion, data in EMOTIONS.items():

        score = 0

        # Check individual keywords
        for word in data["words"]:

            pattern = r"\b" + re.escape(word) + r"\b"

            for match in re.finditer(pattern, text):

                if not is_negated(text, match.start()):
                    score += 2

        # Check emotion phrases
        for phrase in data["phrases"]:

            start = 0

            while True:
                position = text.find(phrase, start)

                if position == -1:
                    break

                if not is_negated(text, position):
                    score += 4

                start = position + len(phrase)

        scores[emotion] = score

    # Select the emotion with the strongest matching evidence
    best_emotion = max(scores, key=scores.get)
    best_score = scores[best_emotion]

    # Use ML model if no clear emotion keyword or phrase is found
    if best_score == 0:
        return model.predict([text])[0]

    # If two emotions have equal scores, use ML prediction
    highest_scores = [
        emotion for emotion, score in scores.items()
        if score == best_score
    ]

    if len(highest_scores) > 1:
        return model.predict([text])[0]

    return best_emotion


# ------------------------------------------------
# HOME ROUTE
# ------------------------------------------------

@app.route("/", methods=["GET"])
def home():

    return jsonify({
        "message": "Welcome to TextMind AI Backend",
        "status": "Running",
        "supported_emotions": list(EMOTIONS.keys())
    })


# ------------------------------------------------
# TEXT ANALYSIS ROUTE
# ------------------------------------------------

@app.route("/analyze", methods=["POST"])
def analyze():

    try:

        data = request.get_json(silent=True) or {}
        text = data.get("text", "")

        if not isinstance(text, str) or not text.strip():

            return jsonify({
                "error": "Please enter valid text."
            }), 400

        text = text.strip()

        if len(text) > 2000:

            return jsonify({
                "error": "Text must be 2000 characters or fewer."
            }), 400

        mood = detect_mood(text)

        statistics = analyze_text(text)

        return jsonify({
            "mood": mood,
            **statistics
        })

    except Exception as error:

        return jsonify({
            "error": str(error)
        }), 500


# ------------------------------------------------
# RUN SERVER
# ------------------------------------------------

if __name__ == "__main__":
    app.run(debug=True, port=5000)

