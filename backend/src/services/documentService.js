import fs from 'node:fs/promises';
import path from 'node:path';
import { PDFParse } from 'pdf-parse';
import mammoth from 'mammoth';

const MIME_TYPES = {
  '.pdf': 'application/pdf',
  '.txt': 'text/plain',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.csv': 'text/csv',
};

export const SUPPORTED_EXTENSIONS = new Set(Object.keys(MIME_TYPES));

export function validateDocumentType(originalName, mimeType) {
  const extension = path.extname(originalName).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(extension) || MIME_TYPES[extension] !== mimeType) {
    const error = new Error('Only PDF, TXT, DOCX, and CSV files are supported.');
    error.code = 'UNSUPPORTED_FILE_TYPE';
    throw error;
  }
  return extension;
}

export async function extractText(filePath, extension) {
  const buffer = await fs.readFile(filePath);
  if (extension === '.pdf') {
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    await parser.destroy();
    return result.text;
  }
  if (extension === '.docx') {
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }
  return buffer.toString('utf8');
}

export function findRelevantChunks(text, query, maxChunks = 4) {
  const chunks = text
    .split(/\n\s*\n|(?<=\. )/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);
  if (chunks.length === 0) return [];

  const terms = query.toLowerCase().split(/\W+/).filter((term) => term.length > 2);
  return chunks
    .map((chunk, index) => ({
      chunk,
      index,
      score: terms.reduce((score, term) => score + (chunk.toLowerCase().includes(term) ? 1 : 0), 0),
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, maxChunks)
    .map(({ chunk }) => chunk)
    .join('\n\n');
}
