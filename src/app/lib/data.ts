// Example customers
export const customers = [
  { id: '1', name: 'Customer 1' },
  { id: '2', name: 'Customer 2' },
  { id: '3', name: 'Customer 3' },
];

// Example invoices
export const invoices = [
  {
    customer_id: customers[0].id,
    amount: 15795,
    status: 'pending',
    date: '2022-12-06',
  },
  {
    customer_id: customers[1].id,
    amount: 20348,
    status: 'paid',
    date: '2022-11-14',
  },
  {
    customer_id: customers[2].id,
    amount: 3049,
    status: 'pending',
    date: '2022-10-29',
  },
];
