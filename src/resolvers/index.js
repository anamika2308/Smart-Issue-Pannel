import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';

const resolver = new Resolver();

resolver.define('getIssueData', async (req) => {
  const issueKey = req.context.extension.issue.key;

  const response = await api
    .asUser()
    .requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,status,priority,assignee,comment`);

  const issue = await response.json();
  const fields = issue.fields;

  return {
    key: issueKey,
    status: fields.status?.name || 'Unknown',
    priority: fields.priority?.name || 'None',
    assignee: fields.assignee?.displayName || 'Unassigned',
    comments: fields.comment?.total || 0,
  };
});

export const handler = resolver.getDefinitions();