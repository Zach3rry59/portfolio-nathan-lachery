import { cvModels, CvMigration } from '../models/Cv.js';
import { devSkillAdditions, deliverySkills } from '../../../shared/dev-skills.js';
import { afpiWorkshopSkills, meiDiplomas, referenceCv, tsmiTraining } from '../../../shared/cv.js';
// Les upserts reprennent une migration interrompue sans écraser les éditions.
// Le marqueur final empêche toute réinsertion après une suppression admin.
export async function migrateCv(){
  if(await CvMigration.exists({_id:'cv-v1'}))return;
  for(const [kind,Model] of Object.entries(cvModels)){
    for(const entry of referenceCv[kind])await Model.updateOne({_id:entry._id},{$setOnInsert:entry},{upsert:true,runValidators:true});
  }
  await CvMigration.updateOne({_id:'cv-v1'},{$setOnInsert:{completedAt:new Date()}},{upsert:true});
}

export async function migrateDevSkills() {
  const migration = 'dev-skills-delivery-v1';
  if (await CvMigration.exists({ _id: migration })) return;
  for (const [id, items] of Object.entries(devSkillAdditions)) {
    await cvModels.skills.updateOne(
      { _id: id, category: 'dev', items: { $not: { $all: items } } },
      { $addToSet: { items: { $each: items } } },
      { runValidators: true },
    );
  }
  await cvModels.skills.updateOne({ _id: deliverySkills._id }, { $setOnInsert: deliverySkills }, { upsert: true, runValidators: true });
  await CvMigration.updateOne({ _id: migration }, { $setOnInsert: { completedAt: new Date() } }, { upsert: true });
}

export async function migrateMaintenanceTraining() {
  const migration = 'maintenance-training-v1';
  if (await CvMigration.exists({ _id: migration })) return;
  for (const diploma of meiDiplomas) {
    await cvModels.training.updateOne(
      { _id: diploma._id }, { $setOnInsert: diploma }, { upsert: true, runValidators: true },
    );
  }
  await cvModels.skills.updateOne(
    { _id: afpiWorkshopSkills._id }, { $setOnInsert: afpiWorkshopSkills }, { upsert: true, runValidators: true },
  );
  await cvModels.training.updateOne(
    { _id: tsmiTraining._id, title: tsmiTraining.title, detail: 'TSMI · Fin prévue : mai 2027' },
    { $set: { detail: tsmiTraining.detail } }, { runValidators: true },
  );
  await CvMigration.updateOne({ _id: migration }, { $setOnInsert: { completedAt: new Date() } }, { upsert: true });
}

export async function removeCapTraining() {
  const migration = 'remove-cap-training-v1';
  if (await CvMigration.exists({ _id: migration })) return;
  await cvModels.training.deleteOne({ _id: '200000000000000000000007', title: /^CAP\b/i });
  await CvMigration.updateOne({ _id: migration }, { $setOnInsert: { completedAt: new Date() } }, { upsert: true });
}
