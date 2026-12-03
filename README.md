# E-commerce Products: Refactor to React Query

## Problems found in the old code
1. Fetching done with useEffect + useState, so loading and error states were handled by hand.
2. Duplicated state for the products list, loading and error.
3. POST and DELETE done manually, so the list had to be refreshed by hand.
4. No caching: the same page was fetched again every time.
5. No optimistic update: delete waited for the server before the screen changed.

## What I changed (step by step)
- Step 1: Set up QueryClientProvider in main.jsx
- Step 2: Added API functions for GET, POST and DELETE
- Step 3: Added useProducts with useQuery, pagination and next-page prefetching
- Step 4: Added useProductMutations with useMutation, invalidation and optimistic delete
- Step 5: Added ProductList component and connected the hooks

## Results (before vs after)
| Measure | Before | After |
|---|---|---|
| Lines of code | n/a (starter code not in repo) | 224 |
| Fetching with useState/useEffect | yes | no (1 useEffect only for prefetch) |
| Repeated requests for same page | yes | cached by React Query |

## How to run
npm install
## Note
npm run dev

## Note
dummyjson.com simulates add and delete but does not persist changes, so deleted products reappear after refetch.

## Live Demo

Coming soon.