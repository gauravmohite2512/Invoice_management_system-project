import json
import os
import re
import sys


def respond_error(message):
    print(json.dumps({"error": message}))
    sys.exit(0)


def configure_tesseract():
    try:
        import pytesseract
    except Exception as exc:
        respond_error(f"pytesseract is not available: {exc}")

    tesseract_cmd = os.environ.get("TESSERACT_CMD")
    if tesseract_cmd:
        pytesseract.pytesseract.tesseract_cmd = tesseract_cmd


def read_image_text(path):
    import pytesseract

    try:
        import cv2

        image = cv2.imread(path)
        if image is None:
            respond_error("Unable to read image file.")
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        gray = cv2.GaussianBlur(gray, (3, 3), 0)
        return pytesseract.image_to_string(gray)
    except ImportError:
        try:
            from PIL import Image, ImageOps
        except Exception as exc:
            respond_error(f"Neither cv2 nor Pillow is available: {exc}")

        image = Image.open(path)
        gray = ImageOps.grayscale(image)
        return pytesseract.image_to_string(gray)


def read_pdf_text(path):
    import pytesseract

    try:
        import fitz
        from PIL import Image
    except Exception as exc:
        respond_error(f"PDF OCR requires PyMuPDF and Pillow: {exc}")

    document = fitz.open(path)
    parts = []

    for page_index in range(min(document.page_count, 3)):
        page = document.load_page(page_index)
        pixmap = page.get_pixmap(matrix=fitz.Matrix(2, 2))
        image = Image.frombytes("RGB", [pixmap.width, pixmap.height], pixmap.samples)
        parts.append(pytesseract.image_to_string(image))

    return "\n".join(parts)


def extract_first(patterns, text):
    for pattern in patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(1).strip()
    return None


def normalize_date(value):
    if not value:
        return None

    normalized = value.replace(".", "/").replace("-", "/")
    match = re.match(r"(\d{1,2})/(\d{1,2})/(\d{2,4})$", normalized)
    if not match:
        return value

    month, day, year = match.groups()
    if len(year) == 2:
        year = f"20{year}"

    return f"{year}-{int(month):02d}-{int(day):02d}"


def normalize_total(value):
    if not value:
        return None
    return value.replace(",", "").replace("$", "").strip()


def main():
    if len(sys.argv) < 2:
        respond_error("Document path is required.")

    path = sys.argv[1]
    if not os.path.exists(path):
        respond_error("Document file does not exist.")

    configure_tesseract()

    extension = os.path.splitext(path)[1].lower()
    if extension == ".pdf":
        text = read_pdf_text(path)
    else:
        text = read_image_text(path)

    invoice_no = extract_first(
        [
            r"invoice\s*(?:no|number|#)\s*[:\s-]*([A-Z0-9\-\/]+)",
            r"bill\s*(?:no|number|#)\s*[:\s-]*([A-Z0-9\-\/]+)",
        ],
        text,
    )
    date = extract_first(
        [
            r"invoice\s*date\s*[:\s-]*([0-9\/\.-]+)",
            r"\bdate\b\s*[:\s-]*([0-9\/\.-]+)",
        ],
        text,
    )
    total = extract_first(
        [
            r"grand\s*total\s*[:\s$-]*([0-9,]+(?:\.[0-9]{1,2})?)",
            r"total\s*amount\s*[:\s$-]*([0-9,]+(?:\.[0-9]{1,2})?)",
            r"\btotal\b\s*[:\s$-]*([0-9,]+(?:\.[0-9]{1,2})?)",
        ],
        text,
    )

    print(
        json.dumps(
            {
                "invoice_no": invoice_no,
                "date": normalize_date(date),
                "total": normalize_total(total),
                "raw_text": text,
            }
        )
    )


if __name__ == "__main__":
    main()
