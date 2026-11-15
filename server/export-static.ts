import { readDb, writeStaticBootstrapFiles } from './store.ts';

async function main() {
  const db = await readDb();
  await writeStaticBootstrapFiles(db);
  console.log('Static bootstrap files exported to public/bootstrap.json and src/data/staticBootstrap.json');
}

main().catch((err) => {
  console.error('Failed to export static bootstrap files:', err);
  process.exit(1);
});
