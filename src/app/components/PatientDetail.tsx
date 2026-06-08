import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Calendar, Activity, TrendingUp, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function PatientDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const patient = {
    id: id,
    name: 'Ahmad Fauzi',
    category: 'Anak',
    birthDate: '2023-02-15',
    age: '3 tahun 2 bulan',
    gender: 'Laki-laki',
    address: 'Jl. Mawar No. 12, RT 03/RW 05, Kelurahan Sukamaju',
    phone: '0812-3456-7890',
    parentName: 'Bapak Fauzi',
  };

  const latestMeasurement = {
    weight: 12.5,
    height: 88.5,
    headCircumference: 47.2,
    date: '2026-05-01',
    status: 'warning',
  };

  const growthData = [
    { month: 'Jan', weight: 11.2, height: 82.0 },
    { month: 'Feb', weight: 11.5, height: 84.0 },
    { month: 'Mar', weight: 11.8, height: 85.5 },
    { month: 'Apr', weight: 12.1, height: 87.0 },
    { month: 'Mei', weight: 12.5, height: 88.5 },
  ];

  const vaccinations = [
    { name: 'BCG', date: '2023-03-01', status: 'completed' },
    { name: 'Polio 1', date: '2023-04-15', status: 'completed' },
    { name: 'DPT 1', date: '2023-05-20', status: 'completed' },
    { name: 'Campak', date: '2024-02-15', status: 'completed' },
    { name: 'DPT Booster', date: '2026-06-15', status: 'scheduled' },
  ];

  const visits = [
    { date: '2026-05-01', weight: 12.5, height: 88.5, notes: 'Pertumbuhan baik, tinggi badan perlu monitoring' },
    { date: '2026-04-01', weight: 12.1, height: 87.0, notes: 'Kondisi sehat' },
    { date: '2026-03-01', weight: 11.8, height: 85.5, notes: 'Perkembangan normal' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <button
          onClick={() => navigate('/patients')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4"
        >
          <ArrowLeft size={20} />
          <span>Kembali ke Daftar Pasien</span>
        </button>
        <h1 className="text-3xl font-bold text-gray-900">{patient.name}</h1>
        <p className="text-gray-600 mt-2">Rekam Medis Pasien</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Patient Info Card */}
        <div className="lg:col-span-1 bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Informasi Pasien</h2>
          <div className="space-y-3">
            <div>
              <span className="text-sm text-gray-600">Kategori</span>
              <p className="text-gray-900 font-medium">👶 {patient.category}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Tanggal Lahir</span>
              <p className="text-gray-900">{patient.birthDate}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Usia</span>
              <p className="text-gray-900">{patient.age}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Jenis Kelamin</span>
              <p className="text-gray-900">{patient.gender}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Alamat</span>
              <p className="text-gray-900">{patient.address}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Orang Tua/Wali</span>
              <p className="text-gray-900">{patient.parentName}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Telepon</span>
              <p className="text-gray-900">{patient.phone}</p>
            </div>
          </div>
        </div>

        {/* Latest Measurement */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Pengukuran Terakhir</h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-600 mb-1">Berat Badan</p>
              <p className="text-2xl font-bold text-blue-900">{latestMeasurement.weight} kg</p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <p className="text-sm text-green-600 mb-1">Tinggi Badan</p>
              <p className="text-2xl font-bold text-green-900">{latestMeasurement.height} cm</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <p className="text-sm text-purple-600 mb-1">Lingkar Kepala</p>
              <p className="text-2xl font-bold text-purple-900">{latestMeasurement.headCircumference} cm</p>
            </div>
          </div>
          <div className="flex items-center gap-2 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
            <AlertCircle size={20} className="text-yellow-600" />
            <div>
              <p className="font-medium text-yellow-900">Perhatian Khusus</p>
              <p className="text-sm text-yellow-700">Tinggi badan sedikit di bawah standar, monitoring intensif diperlukan</p>
            </div>
          </div>
        </div>
      </div>

      {/* Growth Chart */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex items-center gap-2 mb-6">
          <TrendingUp size={24} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900">Grafik Pertumbuhan (5 Bulan Terakhir)</h2>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={growthData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis yAxisId="left" label={{ value: 'Berat (kg)', angle: -90, position: 'insideLeft' }} />
            <YAxis yAxisId="right" orientation="right" label={{ value: 'Tinggi (cm)', angle: 90, position: 'insideRight' }} />
            <Tooltip />
            <Legend />
            <Line yAxisId="left" type="monotone" dataKey="weight" stroke="#3b82f6" strokeWidth={2} name="Berat Badan (kg)" />
            <Line yAxisId="right" type="monotone" dataKey="height" stroke="#10b981" strokeWidth={2} name="Tinggi Badan (cm)" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vaccination History */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Activity size={24} className="text-green-600" />
            <h2 className="font-semibold text-gray-900">Riwayat Imunisasi</h2>
          </div>
          <div className="space-y-3">
            {vaccinations.map((vac, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{vac.name}</p>
                  <p className="text-sm text-gray-600">{vac.date}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs ${
                    vac.status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {vac.status === 'completed' ? 'Selesai' : 'Terjadwal'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Visit History */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Calendar size={24} className="text-purple-600" />
            <h2 className="font-semibold text-gray-900">Riwayat Kunjungan</h2>
          </div>
          <div className="space-y-3">
            {visits.map((visit, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <p className="font-medium text-gray-900">{visit.date}</p>
                <p className="text-sm text-gray-600 mt-1">
                  BB: {visit.weight} kg | TB: {visit.height} cm
                </p>
                <p className="text-sm text-gray-700 mt-1">{visit.notes}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
