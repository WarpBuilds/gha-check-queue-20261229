const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
test('fixture',()=>{
  assert.equal(2+2,4);
  if (process.env.GITHUB_EVENT_NAME==='merge_group' && fs.existsSync('fail-queue.txt')) {
    assert.fail('Intentional merge-group failure');
  }
  if (process.env.GITHUB_EVENT_NAME==='pull_request' && fs.existsSync('fail-pr.txt')) {
    assert.fail('Intentional pull-request failure');
  }
});
