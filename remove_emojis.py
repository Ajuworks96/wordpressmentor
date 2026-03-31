import os
import re

emoji_pattern = re.compile(
    "["
    u"\U0001f600-\U0001f64f"  # emoticons
    u"\U0001f300-\U0001f5ff"  # symbols & pictographs
    u"\U0001f680-\U0001f6ff"  # transport & map symbols
    u"\U0001f1e0-\U0001f1ff"  # flags (iOS)
    u"\u2702-\u27b0"          # Dingbats
    u"\u24C2-\u25B6"          # misc
    u"\U0001f900-\U0001f9ff"  # Supplemental Symbols and Pictographs
    "]+", flags=re.UNICODE)

directory = "src/sections"

for filename in os.listdir(directory):
    if filename.endswith(".jsx"):
        filepath = os.path.join(directory, filename)
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        new_content = emoji_pattern.sub('', content)

        # Also replace remaining common symbols like ✅, ⚡️, 📸, 🎨, 🖼️, 📝, ⚙️, 🔧, 🧩, 📦, 📐
        new_content = re.sub(r'[✅⚡📸🎨🖼📝⚙🔧��📦📐]', '', new_content)
        new_content = re.sub(r'[\ufe0f]', '', new_content)

        if content != new_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(new_content)
            print(f"Removed emojis from {filename}")

