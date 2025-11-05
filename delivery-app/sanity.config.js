import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { visionTool } from '@sanity/vision'
import { schemaTypes } from './schemaTypes'  // import array directly

export default defineConfig({
  name: 'default',
  title: 'deliveryApp',

  projectId: 'iixp1496',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,  // array from schemaTypes/index.js
  },
})
