import { useState, useEffect } from 'react';

function useApi(apiFunc, dependencies = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancel = false;
    setLoading(true);
    setError(null);

    Promise.resolve()
      .then(() => apiFunc())
      .then((res) => { if(!cancel) setData(res); })
      .catch((err) => { if(!cancel) setError(err.message || String(err)); })
      .finally(() => { if(!cancel) setLoading(false); });

    return () => { cancel = true; };
  }, dependencies);

  return { data, loading, error };
}

export default useApi;
