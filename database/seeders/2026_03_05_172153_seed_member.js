import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Member) {
    await db.Member.bulkCreate([
      
      {
        teamId: 1,
        fullName: 'Jakab Pista',
        position: 'kapus'
      },

      {
        teamId: 2,
        fullName: 'Sándor Pál',
        position: 'csatár'
      },

      {
        teamId: 3,
        fullName: 'Gábor János',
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
