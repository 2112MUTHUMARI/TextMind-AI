
import re
from collections import Counter
import math

def analyze_text(text):

    lower_text = text.lower()

    # Vowel counts
    vowels = "aeiou"

    vowel_counts = {
        vowel: lower_text.count(vowel)
        for vowel in vowels
    }

    total_vowels = sum(vowel_counts.values())

    # Consonants
    total_consonants = sum(
        1 for char in lower_text
        if char.isalpha() and char not in vowels
    )

    # Words
    words = re.findall(r"\b[\w']+\b", lower_text)

    total_words = len(words)

    # Characters
    total_characters = len(text)

    # Sentences
    sentences = [
        sentence for sentence in re.split(r"[.!?]+", text)
        if sentence.strip()
    ]

    total_sentences = len(sentences)

    # Average word length
    average_word_length = (
        sum(len(word) for word in words) / total_words
        if total_words else 0
    )

    # Reading time
    reading_time = max(1, math.ceil(total_words / 200 * 60))

    # Word frequency
    stop_words = {
        "the", "is", "a", "an", "and", "to", "of",
        "in", "it", "i", "am", "my", "this", "that"
    }

    frequency = Counter(
        word for word in words
        if word not in stop_words
    )

    top_words = frequency.most_common(5)

    repeated_words = [
        {"word": word, "count": count}
        for word, count in frequency.items()
        if count > 1
    ]

    return {
        "vowelCounts": vowel_counts,
        "totalVowels": total_vowels,
        "totalConsonants": total_consonants,
        "words": total_words,
        "characters": total_characters,
        "sentences": total_sentences,
        "averageWordLength": round(average_word_length, 1),
        "readingTime": reading_time,
        "topWords": [
            {"word": word, "count": count}
            for word, count in top_words
        ],
        "repeatedWords": repeated_words
    }
