import os
import sys
import PyPDF2

if __name__ == "__main__":
    sys.stdout.reconfigure(encoding='utf-8')
    
    files = [f for f in os.listdir('.') if f.lower().endswith('.pdf')]
    
    if not files:
        print("No PDF files found.")
    
    for filename in sorted(files):
        print(f"\n--- START OF FILE: {filename} ---\n")
        try:
            with open(filename, 'rb') as f:
                reader = PyPDF2.PdfReader(f)
                for i, page in enumerate(reader.pages):
                    text = page.extract_text()
                    if text:
                        print(f"[Page {i+1}]")
                        print(text)
                    else:
                        print(f"[Page {i+1}] (No text found)")
        except Exception as e:
            print(f"Error reading {filename}: {e}")
        print(f"\n--- END OF FILE: {filename} ---\n")
