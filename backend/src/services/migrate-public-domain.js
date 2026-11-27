import { Project } from '../models/Project.js';
import { CvMigration } from '../models/Cv.js';
import { publicSite } from '../../../shared/public-pages.js';
import { sofipScreenshots } from '../../../shared/project-details.js';

const oldSite = 'https://portfolio-nathan-lachery.pages.dev';

export async function migratePublicDomain() {
  const _id = 'public-domain-nathan-lachery-v1';
  if (await CvMigration.exists({ _id })) return;
  await Project.updateOne(
    { slug: 'portfolio-nathan-lachery', demoUrl: { $in: [oldSite, oldSite + '/'] } },
    { $set: { demoUrl: publicSite } },
    { runValidators: true },
  );
  const slug = 'gestion-de-cles-sofip';
  for (const { url } of sofipScreenshots) {
    const previous = oldSite + new URL(url).pathname;
    await Project.updateOne({ slug, imageUrl: previous }, { $set: { imageUrl: url } }, { runValidators: true });
    await Project.updateOne(
      { slug, 'screenshots.url': previous },
      { $set: { 'screenshots.$[shot].url': url } },
      { arrayFilters: [{ 'shot.url': previous }], runValidators: true },
    );
  }
  await CvMigration.updateOne({ _id }, { $setOnInsert: { completedAt: new Date() } }, { upsert: true });
}
