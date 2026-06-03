import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiDollarSign } from 'react-icons/fi';
import axios from 'axios';
import { getUID } from '../../utils/GetUID';

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: string;
  branch: string;
  payment: string;
  quantity: number;
}

export const RecentTransaction = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const uid = getUID();
        const res = await axios.get(`http://localhost:8000/transactions/recent?uid=${uid}`);
        setTransactions(res.data.transactions);
      } catch (err) {
        setError('Failed to load transactions.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const displayed = showAll ? transactions : transactions.slice(0, 5);

  return (
    <div className='col-span-12 rounded border border-stone-300 p-4'>
      <div className='mb-4 flex items-center justify-between'>
        <h3 className='flex items-center gap-1.5 font-medium'>
          <FiDollarSign /> Recent Transactions
        </h3>
        {transactions.length > 5 && (
          <button
            className='text-sm text-violet-500 hover:underline'
            onClick={() => setShowAll(!showAll)}
          >
            {showAll ? 'Show less' : 'See all'}
          </button>
        )}
      </div>

      {loading && (
        <div className='flex items-center justify-center py-10'>
          <div className='w-8 h-8 border-4 border-violet-500 border-t-transparent rounded-full animate-spin' />
        </div>
      )}

      {error && (
        <p className='text-red-500 text-sm text-center py-6'>{error}</p>
      )}

      {!loading && !error && transactions.length === 0 && (
        <p className='text-stone-400 text-sm text-center py-6'>
          No transactions yet. Upload a file to get started.
        </p>
      )}

      {!loading && !error && transactions.length > 0 && (
        <table className='w-full table-auto'>
          <TableHead />
          <tbody>
            {displayed.map((tx, index) => (
              <TableRow key={`${tx.id}-${index}`} {...tx} index={index} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

const TableHead = () => (
  <thead className='text-left text-sm text-stone-500 border-b border-stone-200'>
    <tr>
      <th className='text-start p-1.5'>Date</th>
      <th className='text-start p-1.5'>Description</th>
      <th className='text-start p-1.5'>Branch</th>
      <th className='text-start p-1.5'>Payment</th>
      <th className='text-start p-1.5'>Amount</th>
      <th className='text-start p-1.5'>Status</th>
      <th className='w-8'></th>
    </tr>
  </thead>
);

interface TableRowProps extends Transaction {
  index: number;
}

const TableRow: React.FC<TableRowProps> = ({
  id,
  date,
  description,
  amount,
  status,
  branch,
  payment,
  index,
}) => {
  return (
    <tr className={index % 2 === 0 ? 'bg-stone-100 text-sm' : 'text-sm'}>
      <td className='p-1.5 text-stone-500'>{date}</td>
      <td className='p-1.5'>{description}</td>
      <td className='p-1.5'>{branch}</td>
      <td className='p-1.5'>{payment}</td>
      <td className='p-1.5 font-medium text-gray-800'>${amount.toLocaleString()}</td>
      <td className='p-1.5'>
        <span
          className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            status === 'Completed'
              ? 'bg-green-50 text-green-600'
              : status === 'Pending'
              ? 'bg-yellow-50 text-yellow-600'
              : 'bg-red-50 text-red-500'
          }`}
        >
          {status}
        </span>
      </td>
      <td className='p-1.5'>
        <span className='text-violet-600 flex items-center gap-1 text-xs'>
          {id} <FiArrowUpRight className='text-xs' />
        </span>
      </td>
    </tr>
  );
};