import { useState } from 'react';
import { Link } from 'react-router';
import { Search, Filter, Baby, Heart, UserCheck } from 'lucide-react';

interface Patient {
  id: string;
  name: string;
  category: 'Anak' | 'Ibu' | 'Lansia';
  age: string;
  lastVisit: string;
  status: 'normal' | 'warning' | 'critical';
}

export function PatientList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const patients: Patient[] = [
    { id: '1', name: 'Ahmad Fauzi', category: 'Anak', age: '3 tahun', lastVisit: '2026-05-01', status: 'warning' },
    { id: '2', name: 'Zahra Amelia', category: 'Anak', age: '2 tahun', lastVisit: '2026-05-02', status: 'normal' },
    { id: '3', name: 'Budi Santoso', category: 'Anak', age: '4 tahun', lastVisit: '2026-04-28', status: 'normal' },
    { id: '4', name: 'Siti Nurhaliza', category: 'Ibu', age: '28 tahun', lastVisit: '2026-05-01', status: 'warning' },
    { id: '5', name: 'Dewi Lestari', category: 'Ibu', age: '32 tahun', lastVisit: '2026-05-03', status: 'normal' },
    { id: '6', name: 'Rina Susanti', category: 'Ibu', age: '25 tahun', lastVisit: '2026-04-30', status: 'normal' },
    { id: '7', name: 'Pak Joko', category: 'Lansia', age: '67 tahun', lastVisit: '2026-05-02', status: 'critical' },
    { id: '8', name: 'Bu Aminah', category: 'Lansia', age: '62 tahun', lastVisit: '2026-05-01', status: 'normal' },
    { id: '9', name: 'Pak Hadi', category: 'Lansia', age: '70 tahun', lastVisit: '2026-04-29', status: 'warning' },
  ];

  const filteredPatients = patients.filter((patient) => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || patient.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Anak':
        return <Baby size={20} className="text-green-600" />;
      case 'Ibu':
        return <Heart size={20} className="text-pink-600" />;
      case 'Lansia':
        return <UserCheck size={20} className="text-purple-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      normal: 'bg-green-100 text-green-700 border-green-200',
      warning: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      critical: 'bg-red-100 text-red-700 border-red-200',
    };
    const labels = {
      normal: 'Normal',
      warning: 'Perlu Perhatian',
      critical: 'Kritis',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs border ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Data Pasien</h1>
        <p className="text-gray-600 mt-2">Kelola data pasien Posyandu</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Cari nama pasien..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Semua Kategori</option>
              <option value="Anak">Anak (0-5 tahun)</option>
              <option value="Ibu">Ibu Menyusui</option>
              <option value="Lansia">Lansia</option>
            </select>
          </div>
        </div>
      </div>

      {/* Patient Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Nama</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Kategori</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Usia</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Kunjungan Terakhir</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Status</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredPatients.map((patient) => (
              <tr key={patient.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-gray-900">{patient.name}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(patient.category)}
                    <span className="text-gray-700">{patient.category}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-700">{patient.age}</td>
                <td className="px-6 py-4 text-gray-700">{patient.lastVisit}</td>
                <td className="px-6 py-4">{getStatusBadge(patient.status)}</td>
                <td className="px-6 py-4">
                  <Link
                    to={`/patients/${patient.id}`}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Lihat Detail
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPatients.length === 0 && (
          <div className="py-12 text-center text-gray-500">
            Tidak ada pasien yang ditemukan
          </div>
        )}
      </div>
    </div>
  );
}
