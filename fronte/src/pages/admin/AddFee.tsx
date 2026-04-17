import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { apiClient } from '../../api/client';
import toast from 'react-hot-toast';

type FormData = {
  name: string;
  amount: number;
  classId: string;
  dueDate: string;
};

export default function AddFee() {
  const navigate = useNavigate();
  const [classes, setClasses] = useState<{ id: number; name: string }[]>([]);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const data = await apiClient('/classes');
        setClasses(data);
      } catch {
        toast.error('Failed to load classes');
      }
    };
    fetchClasses();
  }, []);

  const onSubmit = async (data: FormData) => {
    try {
      await apiClient('/fees', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      toast.success('Fee created');
      navigate('/fees');
    } catch {
      toast.error('Failed to create fee');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Add New Fee</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 bg-white p-6 rounded-lg shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Fee Name</label>
          <input {...register('name', { required: true })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.name && <p className="text-red-500 text-sm">Required</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount (GHS)</label>
          <input type="number" step="0.01" {...register('amount', { required: true, min: 0 })} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
          {errors.amount && <p className="text-red-500 text-sm">Required (minimum 0)</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Class (optional)</label>
          <select {...register('classId')} className="w-full px-4 py-2 border border-gray-300 rounded-lg">
            <option value="">All Classes</option>
            {classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Due Date (optional)</label>
          <input type="date" {...register('dueDate')} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
        </div>
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 font-medium">
          Add Fee
        </button>
      </form>
    </div>
  );
}