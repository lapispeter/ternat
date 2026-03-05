import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Team) {
    await db.Team.bulkCreate([
      
      {
        name: 'Kakasok',
        city: 'Szolnok',
        league: 'városi liga'
      },

      {
        name: 'Kacsák',
        city: 'Szeged',
        league: 'megyei liga'
      },

      {
        name: 'tehenek',
        city: 'Sarkad',
        league: 'megyei liga'
      },

    ]);
  }else {
    await QueryInterface.bulkInsert('teams', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('teams');
}

export { up, down }
