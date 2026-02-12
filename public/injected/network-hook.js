const originalFetch = window.fetch;

window.fetch = async (...args) => {
  const response = await originalFetch(...args);

  try {
    if (args[0].includes("/rest/api/")) {
      const clone = response.clone();
      clone.json().then(data => {
        if (data?.fields?.status?.name) {
          window.postMessage({
            source: "jira-buckets",
            type: "STATUS_UPDATE",
            status: data.fields.status.name
          });
        }
      });
    }
  } catch (e) {}

  return response;
};
