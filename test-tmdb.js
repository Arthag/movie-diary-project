import { getTMDBData, TMDB_Popular, TMDB_Search } from './src/tmdb.js';


const basic = await getTMDBData('movie/popular');
console.log("getTMDBData:", basic);

const simplePopular = await TMDB_Popular();
console.log("TMDB_Popular:",simplePopular);

const searchByObject = await TMDB_Search({
  query: 'Jurassic',
});
console.log('TMDB_Search(Object):',searchByObject);

const searchByString = await TMDB_Search('Jurassic');
console.log('TMDB_Search(String):',searchByString);
