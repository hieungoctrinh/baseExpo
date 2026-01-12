import { QueryClientProvider } from '@tanstack/react-query';
import React from 'react';
import { queryClient } from '../config/query';

interface QueryProviderProps {
  children: React.ReactNode;
}

export const QueryProvider: React.FC<QueryProviderProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};
