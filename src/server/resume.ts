import { fileTypeFromBuffer } from 'file-type';
import { maxResumeBytes } from '@/config/form-limits';
import { SubmissionError } from '@/server/validation';

const wordStream = Buffer.from('WordDocument\0', 'utf16le');

function hasWordStreamEntry(content: Buffer) {
  // Compound File directory entries are aligned to 128 bytes. A DOC has a WordDocument stream.
  for (let offset = 512; offset + 128 <= content.length; offset += 128) {
    if (
      content.readUInt16LE(offset + 64) === wordStream.length &&
      content[offset + 66] === 2 &&
      content.subarray(offset, offset + wordStream.length).equals(wordStream)
    ) return true;
  }
  return false;
}

export async function readResume(file: FormDataEntryValue | null) {
  if (!(file instanceof File) || file.size === 0) {
    throw new SubmissionError('Choose a resume to upload.');
  }
  if (file.size > maxResumeBytes) {
    throw new SubmissionError('Resume file must be 4 MB or smaller.');
  }

  const extension = file.name.slice(file.name.lastIndexOf('.') + 1).toLowerCase();
  if (!file.name.includes('.') || !['pdf', 'doc', 'docx'].includes(extension)) {
    throw new SubmissionError('Resume must be a PDF, DOC, or DOCX file.');
  }

  const content = Buffer.from(await file.arrayBuffer());
  const detected = await fileTypeFromBuffer(content).catch(() => undefined);
  const isLegacyWord = extension === 'doc' && detected?.ext === 'cfb' && hasWordStreamEntry(content);
  if (!isLegacyWord && detected?.ext !== extension) {
    throw new SubmissionError('The resume content does not match its file type.');
  }

  return {
    filename: 'resume.' + extension,
    content,
    contentType: isLegacyWord ? 'application/msword' : detected?.mime,
  };
}
