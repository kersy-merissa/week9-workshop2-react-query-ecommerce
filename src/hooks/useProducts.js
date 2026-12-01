import { useEffect } from 'react';
import {
  useQuery,
  useQueryClient,
  keepPreviousData,
} from '@tanstack/react-query';
import { fetchProducts } from '../api/products';

export function useProducts(page = 1, limit = 6) {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['products', page, limit],
    queryFn: () => fetchProducts({ page, limit }),
    placeholderData: keepPreviousData,
  });

  useEffect(() => {
    if (query.data?.hasMore) {
      queryClient.prefetchQuery({
        queryKey: ['products', page + 1, limit],
        queryFn: () => fetchProducts({ page: page + 1, limit }),
      });
    }
  }, [query.data?.hasMore, page, limit, queryClient]);

  return {
    products: query.data?.items ?? [],
    total: query.data?.total ?? 0,
    hasMore: query.data?.hasMore ?? false,
    isLoading: query.isPending,
    isFetching: query.isFetching,
    isPlaceholderData: query.isPlaceholderData,
    error: query.error,
  };
}
