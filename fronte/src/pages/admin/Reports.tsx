import { Download } from 'lucide-react';

const reports = [
  { name: 'Students List', href: `${import.meta.env.VITE_API_URL}/reports/students`, filename: 'students.csv' },
  // Add more reports as needed
];

export default function Reports() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Reports</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm">
        <div className="space-y-4">
          {reports.map(report => (
            <a
              key={report.name}
              href={report.href}
              download={report.filename}
              className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
            >
              <span className="font-medium">{report.name}</span>
              <Download className="h-5 w-5 text-gray-500" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}