import * as pdfjsLib from 'pdfjs-dist';
import Tesseract from 'tesseract.js';
import { assertSafeUpload, clampExtractedText } from '@/lib/upload-security';

// Set up PDF.js worker
pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export async function extractTextFromFile(file: File): Promise<string> {
  await assertSafeUpload(file);

  const fileType = file.type;
  let text = '';

  if (fileType === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
    text = await extractTextFromPDF(file);
  } else if (fileType.startsWith('image/')) {
    text = await extractTextFromImage(file);
  } else {
    throw new Error('Unsupported file type. Please upload a PDF or image.');
  }

  return clampExtractedText(text);
}

async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const maxPages = Math.min(pdf.numPages, 20);
    let fullText = '';

    for (let i = 1; i <= maxPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += pageText + '\n';
    }

    return fullText.trim();
  } catch (error) {
    console.error('Error extracting text from PDF:', error);
    throw new Error('Failed to extract text from PDF. Please try another file.');
  }
}

async function extractTextFromImage(file: File): Promise<string> {
  try {
    const result = await Tesseract.recognize(file, 'eng', {
      logger: () => undefined,
    });
    return result.data.text.trim();
  } catch (error) {
    console.error('Error extracting text from image:', error);
    throw new Error('Failed to extract text from image. Please try another file.');
  }
}
