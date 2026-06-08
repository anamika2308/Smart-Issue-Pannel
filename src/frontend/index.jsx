import React, { useEffect, useState } from 'react';
import ForgeReconciler, { Text, Stack, Button } from '@forge/react';
import { invoke } from '@forge/bridge';

const App = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadData = () => {
    setLoading(true);
    invoke('getIssueData').then((res) => {
      setData(res);
      setLoading(false);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) return <Text>Loading...</Text>;

  return (
    <Stack space="space.100">
      <Text weight="bold">Issue: {data.key}</Text>
      <Text>Status: {data.status}</Text>
      <Text>Priority: {data.priority}</Text>
      <Text>Assignee: {data.assignee}</Text>
      <Text>Comments: {data.comments}</Text>
      <Button onClick={loadData}> Refresh</Button>
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);