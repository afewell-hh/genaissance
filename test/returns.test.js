'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {inspect, render} = require('../scripts/returns');
const task = {repo:'genaissance', issue:48, owner:'Research lead', dependency:'Review limits'};
const comment = (id, body, bot=false, updated=id)=>({
  id, body, user:{login:bot?'claude[bot]':'afewell-hh',type:bot?'Bot':'User'},
  created_at:new Date(id*1000).toISOString(), updated_at:new Date(updated*1000).toISOString()
});
const req = comment(1,'@claude role:challenger\nPlease check');
const working = comment(2,'Claude Code is working…',true);
const answer = comment(2,'**Claude finished the task**\n[View job](https://github.com/afewell-hh/genaissance/actions/runs/9)\nReview notes',true,3);
const ack = comment(4,'Reviewed request 1 reply 2\nHold for inspection.');
const state = (...items)=>inspect(task,items).status;

test('a bot editing its progress reply supplies a candidate, never a decision',()=>{
  assert.equal(state(req),'Requested');
  assert.equal(state(req,working),'In progress');
  assert.equal(state(req,answer,comment(4,'thanks')),'Check reply');
  assert.equal(state(req,answer,ack),'Acknowledged');
  assert.equal(state(req,{...answer,updated_at:ack.created_at},ack),'Check reply');
});
test('unrelated authors, mismatched receipts and altered requests do not count',()=>{
  assert.equal(state(req,{...answer,user:{login:'other',type:'Bot'}},ack),'Requested');
  assert.equal(state(req,answer,{...ack,user:{login:'other',type:'User'}}),'Check reply');
  assert.equal(state(req,answer,comment(4,'Reviewed request 1 reply 33')),'Check reply');
  assert.equal(state({...req,updated_at:answer.updated_at},answer,ack),'Inspect thread');
  assert.equal(state(req,comment(2,'Error',true),ack),'Inspect thread');
});
test('new requests, overlapping responses and duplicate events stay distinct',()=>{
  const later=comment(5,req.body);
  assert.equal(state(req,answer,ack,later),'Requested');
  assert.equal(state(req,answer,answer,ack),'Acknowledged');
  assert.equal(state(req,answer,comment(3,answer.body,true)),'Inspect thread');
  assert.equal(state(req,later,comment(6,answer.body,true),comment(7,'Reviewed request 1 reply 6')),'Check reply');
});
test('missing or partial evidence stays visible without echoing comments',()=>{
  assert.equal(state(),'No request');
  const out=render([task,{...task,issue:49}],t=>{
    if(t.issue===48)throw Error('PRIVATE');
    return [req,answer];
  });
  assert.match(out,/Unavailable/);
  assert.match(out,/Check reply/);
  assert.doesNotMatch(out,/PRIVATE|Please check|Review notes/);
  assert.match(out,/issues\/49#issuecomment-2/);
});
