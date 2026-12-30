# React + Vite
# 🧠 TextMind AI – Emotion Detection and Text Analysis

## 📌 About the Project

TextMind AI is an AI-powered web application that analyzes user-entered text and predicts the emotion expressed in it. It also provides useful text statistics such as word count, character count, vowel count, reading time, and frequently used words.

## ✨ Features

- Emotion detection across 20 emotion categories.
- Hybrid emotion detection using Machine Learning and keyword-based analysis.
- Text statistics and analysis.
- Vowel count analysis.
- Word frequency analysis.
- Emotion history and dashboard.
- Interactive and user-friendly interface.

## 😊 Supported Emotions

Happy, Sad, Angry, Excited, Bored, Anxious, Fearful, Calm, Confused, Surprised, Hopeful, Lonely, Grateful, Frustrated, Disappointed, Proud, Guilty, Jealous, Loved, and Curious.

## 🛠️ Technologies Used

**Frontend**
- React.js
- Vite
- JavaScript
- CSS

**Backend**
- Python
- Flask
- Flask-CORS

**Machine Learning**
- Scikit-learn
- TF-IDF Vectorizer
- Logistic Regression
- Pandas
- Joblib

## 📂 Project Structure

```text
TextMind-AI/
│
├── Frontend/
│   └── TextMind-AI/
│       ├── src/
│       ├── public/
│       └── package.json
│
├── Backend/
│   ├── app.py
│   ├── train_model.py
│   ├── text_analyzer.py
│   ├── dataset.csv
│   ├── mood_model.pkl
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/2112MUTHUMARI/TextMind-AI.git
```

### 2. Setup Backend

```bash
cd Backend
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
python app.py
```

Backend runs at:

`http://127.0.0.1:5000/`

### 3. Setup Frontend

Open another terminal:

```bash
cd Frontend/TextMind-AI
npm install
npm run dev
```

Open the local URL displayed in the terminal.

## 🤖 Machine Learning Approach

TextMind AI uses TF-IDF vectorization and Logistic Regression for machine-learning-based emotion prediction, combined with keyword-based rules for identifying clear emotional expressions.

## 🎯 Project Objective

The main objective is to develop an interactive AI-based application that identifies emotions from text and provides meaningful text analysis.

## ⚠️ Disclaimer

This project is developed for educational purposes. Emotion predictions are not guaranteed to be accurate and should not be treated as clinical or psychological assessments.

## 👩‍💻 Author

**Muthumari**

AI & Data Science Student
