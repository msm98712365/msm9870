import zipfile
import xml.etree.ElementTree as ET
import os

def get_docx_text(path):
    try:
        with zipfile.ZipFile(path, 'r') as zip_ref:
            xml_content = zip_ref.read('word/document.xml')
            tree = ET.fromstring(xml_content)
            
            # Namespaces
            ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
            
            text_parts = []
            for paragraph in tree.findall('.//w:p', ns):
                for run in paragraph.findall('.//w:r', ns):
                    for text in run.findall('.//w:t', ns):
                        if text.text:
                            text_parts.append(text.text)
                text_parts.append('\n')
            
            return "".join(text_parts)
    except Exception as e:
        return f"Error reading {path}: {e}"

files = [
    "Integration Workflow.docx",
    "אפיון מערכת מיכאל - נישת ביוטי.docx",
    "הוראות לסוכני Antigravity (פרומפט מפתח).docx",
    "מארגן הלידים.docx"
]

with open("extracted_text.txt", "w", encoding="utf-8") as out_file:
    for file in files:
        out_file.write(f"--- {file} ---\n")
        if os.path.exists(file):
            out_file.write(get_docx_text(file))
        else:
            out_file.write("File not found")
        out_file.write("\n" + "="*50 + "\n")
