import Typesense from 'typesense';
import { readFileSync } from 'fs';
import { join } from 'path';
import 'dotenv/config';

(async () => {
  const typesense = new Typesense.Client({
    apiKey: process.env.TYPESENSE_ADMIN_API_KEY || 'xyz',
    nodes: [
      {
        host: process.env.NEXT_PUBLIC_TYPESENSE_HOST || 'localhost',
        port: parseInt(process.env.NEXT_PUBLIC_TYPESENSE_PORT || '8108'),
        protocol: process.env.NEXT_PUBLIC_TYPESENSE_PROTOCOL || 'http',
      },
    ],
  });

  // Read the chord data from our data file
  const chordDataPath = join(process.cwd(), 'data', 'chords.json');
  const chordDataRaw = readFileSync(chordDataPath, 'utf-8');
  const ChordData = JSON.parse(chordDataRaw);

  try {
    await typesense.collections('multi-instrument-chords').retrieve();
    console.log('Found existing collection of multi-instrument-chords');

    console.log('Deleting collection');
    await typesense.collections('multi-instrument-chords').delete();
  } catch (err) {
    console.log('Collection does not exist, creating new one...');
  }

  console.log('Creating schema...');

  await typesense.collections().create({
    name: 'multi-instrument-chords',
    enable_nested_fields: true,
    fields: [
      {
        name: 'key',
        type: 'string',
        facet: true,
      },
      {
        name: 'suffix',
        type: 'string',
        facet: true,
      },
      {
        name: 'instrument',
        type: 'string',
        facet: true,
      },
      {
        name: 'positions',
        type: 'object[]',
      },
      {
        name: 'positions.capo',
        type: 'bool[]',
        optional: true,
        facet: true,
      },
      {
        name: 'positions.hand',
        type: 'string[]',
        optional: true,
        facet: true,
      },
    ],
    symbols_to_index: ['#'],
  });

  console.log('Populating collection...');

  try {
    const returnData = await typesense
      .collections('multi-instrument-chords')
      .documents()
      .import(ChordData);

    console.log('Return data: ', returnData);
    console.log('Successfully indexed chords!');
  } catch (err) {
    console.error('Error indexing data:', err);
  }
})();