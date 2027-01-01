const assert = require("node:assert/strict");
require("reflect-metadata");
const {Test} = require("@nestjs/testing");
const {Module,Global} = require("@nestjs/common");
const {MikroOrmModule,InjectRepository,getEntityManagerToken} = require("@mikro-orm/nestjs");
class Book {}
class Reader { constructor(repo){ this.repo=repo; } }
InjectRepository(Book,"library")(Reader,undefined,0);
class Database {}
Global()(Database);
const token = getEntityManagerToken("library");
Module({providers:[{provide:token,useValue:{getRepository:entity=>({entity})}}],exports:[token]})(Database);

(async()=>{
  await assert.rejects(MikroOrmModule.forRoot(),/contextName/);
  const root = await MikroOrmModule.forRoot({contextName:"library",connect:false});
  assert(root.providers.length);
  const compile = imports=>Test.createTestingModule({imports:[Database,...imports],providers:[Reader]}).compile();
  await assert.rejects(compile([]),/BookRepository/);
  const app = await compile([MikroOrmModule.forFeature([Book],"library")]);
  assert.equal(app.get(Reader).repo.entity,Book);
  await app.close();
  console.log("NEST-MIKRO-001,NEST-MIKRO-002 verified");
})();
