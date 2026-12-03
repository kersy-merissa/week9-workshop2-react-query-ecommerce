import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createProduct, deleteProductById } from '../api/products';

export function useProductMutations() {
  const queryClient = useQueryClient();

  const addProductMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: deleteProductById,
    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ['products'] });

      const previousQueries = queryClient.getQueriesData({
        queryKey: ['products'],
      });

      queryClient.setQueriesData({ queryKey: ['products'] }, (oldData) => {
        if (!oldData || !Array.isArray(oldData.items)) {
          return oldData;
        }

        return {
          ...oldData,
          items: oldData.items.filter((item) => item.id !== productId),
          total: Math.max(0, (oldData.total ?? 1) - 1),
        };
      });

      return { previousQueries };
    },
    onError: (_error, _productId, context) => {
      if (context?.previousQueries) {
        context.previousQueries.forEach(([queryKey, data]) => {
          queryClient.setQueryData(queryKey, data);
        });
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });

  return {
    addProduct: addProductMutation.mutate,
    addProductAsync: addProductMutation.mutateAsync,
    isAdding: addProductMutation.isPending,
    addError: addProductMutation.error,
    deleteProduct: deleteProductMutation.mutate,
    isDeleting: deleteProductMutation.isPending,
    deleteError: deleteProductMutation.error,
  };
}
