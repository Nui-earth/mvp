import type { NextApiRequest, NextApiResponse } from 'next'
import formidable from 'formidable'
import fs from 'fs/promises'
import path from 'path'
import { supabase } from '../../lib/supabaseClient'

export const config = {
  api: {
    bodyParser: false
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { userId, filename, mime, size, file } = req.body;
  if (!userId || !filename || !file) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  // Upload to Supabase Storage
  const { data: storageData, error: storageError } = await supabase.storage
    .from('documents')
    .upload(filename, file, { contentType: mime });
  if (storageError) {
    return res.status(400).json({ error: storageError.message });
  }
  // Store metadata in Supabase DB
  const { data: dbData, error: dbError } = await supabase
    .from('documents')
    .insert([{ userId, filename, filepath: storageData.path, mime, size }]);
  if (dbError) {
    return res.status(400).json({ error: dbError.message });
  }
  if (!dbData) {
    return res.status(500).json({ error: 'Failed to store document metadata.' });
  }
  const documents = dbData as any[];
  if (documents.length === 0) {
    return res.status(500).json({ error: 'Failed to store document metadata.' });
  }
  return res.status(200).json({ document: documents[0] });
}
