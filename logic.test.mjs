import test from 'node:test';import assert from 'node:assert/strict';import {validate,forecast,key} from './logic.mjs';
test('missing demand is zero',()=>assert.deepEqual(forecast({employees:[{dept:'A'}],shifts:[],needs:[]},'2026-01-01'),[{dept:'A',need:0,assigned:0,delta:0}]));
test('break outside shift rejected',()=>assert.ok(validate('shifts',{name:'test',dept:'A',date:'2026-01-01',status:'Рабочая смена',start:'09:00',end:'18:00',breakStart:'08:00',breakEnd:'10:00'}).length));
test('missing rate allowed',()=>assert.deepEqual(validate('employees',{name:'test',dept:'A'}),[]));
test('department is part of identity',()=>assert.notEqual(key('employees',{name:'test',dept:'A'}),key('employees',{name:'test',dept:'B'})));
