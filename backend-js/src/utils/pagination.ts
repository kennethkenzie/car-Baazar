export const paginate = (total: number, page: number, perPage: number) => ({
  total,
  page,
  per_page: perPage,
  last_page: Math.ceil(total / perPage),
});
