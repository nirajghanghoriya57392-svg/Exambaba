import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

// Polyfill for Promise.withResolvers (required for PDF.js 4.0+)
if (typeof (Promise as any).withResolvers === 'undefined') {
  (Promise as any).withResolvers = function () {
    let resolve, reject;
    const promise = new Promise((res, rej) => {
      resolve = res;
      reject = rej;
    });
    return { promise, resolve, reject };
  };
}

// Polyfill for .at() method (required for some PDF.js versions)
function atPolyfill(this: any, n: number) {
  n = Math.trunc(n) || 0;
  if (n < 0) n += this.length;
  if (n < 0 || n >= this.length) return undefined;
  return this[n];
}

if (!Array.prototype.at) {
  Array.prototype.at = atPolyfill;
}
if (!String.prototype.at) {
  String.prototype.at = function (this: string, n: number) {
    n = Math.trunc(n) || 0;
    if (n < 0) n += this.length;
    if (n < 0 || n >= this.length) return undefined;
    return String(this).charAt(n);
  };
}
const TypedArrays = [
  Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array,
  Int32Array, Uint32Array, Float32Array, Float64Array
];
for (const TypedArray of TypedArrays) {
  if (typeof TypedArray !== 'undefined' && !TypedArray.prototype.at) {
    TypedArray.prototype.at = atPolyfill;
  }
}

// Configure the worker - using the local bundled worker for reliability
// @ts-ignore
import pdfjsWorker from 'pdfjs-dist/legacy/build/pdf.worker.min.mjs?url';
pdfjs.GlobalWorkerOptions.workerSrc = pdfjsWorker;

/**
 * Extracts all text from a PDF file
 * @param file The PDF file object
 * @returns The extracted text content
 */
export async function extractTextFromPdf(file: File): Promise<string> {
  console.log(`[PDF] Starting extraction for: ${file.name} (${file.size} bytes)`);
  const arrayBuffer = await file.arrayBuffer();
  
  try {
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    console.log(`[PDF] Document loaded. Pages: ${pdf.numPages}`);
    
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      console.log(`[PDF] Processing page ${i}/${pdf.numPages}...`);
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      // Filter out TextMarkedContent items which don't have 'str' or 'transform'
      const textItems = textContent.items.filter((item: any) => 'str' in item && 'transform' in item) as any[];

      // Sort items by vertical position (y) then horizontal (x) to preserve layout
      const sortedItems = [...textItems].sort((a: any, b: any) => {
        if (Math.abs(a.transform[5] - b.transform[5]) < 5) {
          return a.transform[4] - b.transform[4];
        }
        return b.transform[5] - a.transform[5];
      });

      let lastY = -1;
      let pageText = '';
      
      for (const item of sortedItems) {
        if (lastY !== -1 && Math.abs(item.transform[5] - lastY) > 5) {
          pageText += '\n';
        }
        pageText += item.str + ' ';
        lastY = item.transform[5];
      }
      
      fullText += pageText + '\n\n';
    }
    
    // Integrity Check: Is this a scanned document?
    const charCount = fullText.trim().length;
    if (charCount < 50 && pdf.numPages > 0) {
      console.warn(`[PDF] Low text density detected (${charCount} chars for ${pdf.numPages} pages). Likely a scanned document.`);
      fullText = `[SCAN_DETECTED] This document appears to be a scanned image. Please use Multimodal Vision for processing.\n\n` + fullText;
    }

    console.log(`[PDF] Extraction complete. Total characters: ${fullText.length}`);
    return fullText;
  } catch (error) {
    console.error('[PDF] Error extracting text:', error);
    throw new Error('Could not read PDF content. Please ensure the file is not corrupted or password-protected.');
  }
}
