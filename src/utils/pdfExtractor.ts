import * as pdfjsLib from 'pdfjs-dist';

// Set worker source for pdfjs-dist
try {
  pdfjsLib.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version || '3.11.174'}/pdf.worker.min.js`;
} catch {
  // worker initialization fallback
}

export async function extractTextFromPdf(file: File): Promise<string> {
  // If file is plain text or markdown
  if (file.type === 'text/plain' || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
    return await file.text();
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(' ');
      fullText += `--- Page ${i} ---\n` + pageText + '\n\n';
    }

    if (!fullText.trim()) {
      throw new Error('PDF appears to contain no selectable text or scanned images.');
    }

    return fullText.trim();
  } catch (error: any) {
    console.warn('pdf.js extraction failed, falling back to text reader:', error);
    try {
      const rawText = await file.text();
      if (rawText && rawText.length > 50) {
        return rawText;
      }
    } catch {
      // ignore
    }
    throw new Error(error.message || 'Failed to extract text from PDF file. Please copy-paste the text directly if needed.');
  }
}

export function convertFileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        // Strip data:application/pdf;base64, header if present
        const base64 = reader.result.split(',')[1] || reader.result;
        resolve(base64);
      } else {
        reject(new Error('Failed to convert file to base64 string'));
      }
    };
    reader.onerror = (error) => reject(error);
  });
}
