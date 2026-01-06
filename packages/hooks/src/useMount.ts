import { useEffect } from 'react';

import { add } from './a';

export const useMount = (callback: () => void) => {
  useEffect(() => {
    add(1, 2);
    callback();
  }, []);
};
