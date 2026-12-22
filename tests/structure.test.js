import test from 'node:test';import assert from 'node:assert/strict';import {existsSync} from 'node:fs';
for(const f of ['database/schema.sql','server/index.js','public/index.html','render.yaml','.env.example'])test(f,()=>assert.ok(existsSync(f)));
