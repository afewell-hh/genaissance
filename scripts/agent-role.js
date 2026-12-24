'use strict';
const fs = require('node:fs');
const roles = require('../docs/agents/roles.json');

// Only a fresh owner comment on an open issue can request a hosted specialist.
// Nothing from the comment becomes a shell command, tool option or role policy.
function route(event) {
  const owner = event.repository?.owner?.login;
  if (!owner || event.sender?.type !== 'User' || event.sender.login !== owner ||
      event.action !== 'created' || event.issue?.state !== 'open' || event.issue.pull_request ||
      event.comment?.user?.login !== owner) return null;
  const text = event.comment.body;
  if (typeof text !== 'string' || (text.match(/@claude/gi) || []).length !== 1 ||
      (text.match(/\brole\s*:/gi) || []).length !== 1) return null;
  const command = /^@claude role:([a-z]+)\r?\n([\s\S]+)$/.exec(text);
  if (!command || !command[2].trim() || !Object.hasOwn(roles, command[1])) return null;
  const role = command[1];
  const prompt = 'Genaissance role ' + role + '. ' + roles[role] +
    ' Follow AGENTS.md and CLAUDE.md. Advisory only. Return one issue reply identifying role, sources, gaps and next owner. No file changes, dispatch, external contact, approval or merge.';
  if (!/^[a-zA-Z0-9 .,-]+$/.test(prompt)) throw Error('Unexpected role instruction');
  const denied = ['Agent','Task','Edit','Write','MultiEdit','NotebookEdit','Bash','PowerShell',
    'mcp__github_file_ops__commit_files','mcp__github_file_ops__delete_files'];
  return {role, args:'--append-system-prompt "' + prompt + '" --disallowedTools "' + denied.join(',') + '"'};
}
if (require.main === module) {
  const result = route(JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8')));
  fs.appendFileSync(process.env.GITHUB_OUTPUT, result
    ? 'approved=true\nargs=' + result.args + '\n' : 'approved=false\n');
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, result
    ? 'Selected role **' + result.role + '**. Check the action result for delivery.\n'
    : 'No role selected. Check the owner, issue state and command in docs/agents/README.md.\n');
}
module.exports = {route};
