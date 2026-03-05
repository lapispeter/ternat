import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Member) {
    await db.Member.bulkCreate([
      
      {
        teamId: 1,
        fullName: 'Pista',
        position: 'kapus'
      },

      {
        teamId: 2,
        fullName: 'Sándor',
        position: 'csatár'
      },

      {
        teamId: 3,
        fullName: 'Gábor',
        position: 'kapus'
      },


    ]);
  }else {
    await QueryInterface.bulkInsert('members', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('members');
}

export { up, down }
