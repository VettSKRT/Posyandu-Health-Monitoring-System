import { useState } from 'react';
import { TrendingUp, Users } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceLine } from 'recharts';

export function GrowthMonitoring() {
  const [selectedMetric, setSelectedMetric] = useState<'weight' | 'height'>('weight');
  const [ageGroup, setAgeGroup] = useState<'0-12' | '12-36' | '36-60'>('12-36');

  const weightData = [
    { month: 0, standard: 3.3, min: 2.5, max: 4.3, patient1: 3.2, patient2: 3.5, patient3: 2.8 },
    { month: 3, standard: 6.0, min: 5.0, max: 7.5, patient1: 5.8, patient2: 6.2, patient3: 5.3 },
    { month: 6, standard: 7.9, min: 6.5, max: 9.8, patient1: 7.5, patient2: 8.2, patient3: 7.0 },
    { month: 9, standard: 9.2, min: 7.5, max: 11.0, patient1: 8.8, patient2: 9.5, patient3: 8.2 },
    { month: 12, standard: 10.2, min: 8.5, max: 12.0, patient1: 9.8, patient2: 10.5, patient3: 9.0 },
    { month: 15, standard: 11.0, min: 9.2, max: 13.0, patient1: 10.5, patient2: 11.3, patient3: 9.6 },
    { month: 18, standard: 11.7, min: 9.8, max: 13.8, patient1: 11.2, patient2: 12.0, patient3: 10.2 },
    { month: 24, standard: 12.5, min: 10.5, max: 15.0, patient1: 12.0, patient2: 13.0, patient3: 11.0 },
    { month: 30, standard: 13.5, min: 11.2, max: 16.0, patient1: 13.0, patient2: 14.0, patient3: 11.8 },
    { month: 36, standard: 14.5, min: 12.0, max: 17.0, patient1: 14.0, patient2: 15.0, patient3: 12.5 },
  ];

  const heightData = [
    { month: 0, standard: 49.9, min: 46.0, max: 53.0, patient1: 49.5, patient2: 50.2, patient3: 47.8 },
    { month: 3, standard: 61.4, min: 57.0, max: 65.0, patient1: 60.8, patient2: 62.0, patient3: 58.5 },
    { month: 6, standard: 67.6, min: 63.0, max: 72.0, patient1: 67.0, patient2: 68.5, patient3: 64.8 },
    { month: 9, standard: 72.0, min: 67.0, max: 77.0, patient1: 71.2, patient2: 73.0, patient3: 68.5 },
    { month: 12, standard: 75.7, min: 70.0, max: 81.0, patient1: 75.0, patient2: 76.5, patient3: 71.8 },
    { month: 15, standard: 79.0, min: 73.0, max: 85.0, patient1: 78.2, patient2: 80.0, patient3: 74.5 },
    { month: 18, standard: 82.0, min: 76.0, max: 88.0, patient1: 81.0, patient2: 83.0, patient3: 77.0 },
    { month: 24, standard: 86.0, min: 80.0, max: 92.0, patient1: 85.0, patient2: 87.0, patient3: 81.0 },
    { month: 30, standard: 90.0, min: 84.0, max: 96.0, patient1: 88.5, patient2: 91.0, patient3: 84.5 },
    { month: 36, standard: 94.0, min: 88.0, max: 100.0, patient1: 92.0, patient2: 95.0, patient3: 87.8 },
  ];

  const currentData = selectedMetric === 'weight' ? weightData : heightData;

  const stats = [
    { label: 'Anak Dipantau', value: '78', color: 'bg-blue-100 text-blue-600' },
    { label: 'Pertumbuhan Normal', value: '64', color: 'bg-green-100 text-green-600' },
    { label: 'Perlu Perhatian', value: '11', color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Risiko Stunting', value: '3', color: 'bg-red-100 text-red-600' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Monitoring Pertumbuhan</h1>
        <p className="text-gray-600 mt-2">Grafik pertumbuhan anak berdasarkan standar kesehatan</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className={`inline-flex p-3 rounded-lg ${stat.color} mb-3`}>
              <Users size={24} />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Chart Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Metrik</label>
            <div className="flex gap-2">
              <button
                onClick={() => setSelectedMetric('weight')}
                className={`flex-1 px-4 py-2 rounded-lg border-2 transition-colors ${
                  selectedMetric === 'weight'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                Berat Badan (kg)
              </button>
              <button
                onClick={() => setSelectedMetric('height')}
                className={`flex-1 px-4 py-2 rounded-lg border-2 transition-colors ${
                  selectedMetric === 'height'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                Tinggi Badan (cm)
              </button>
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Kelompok Usia</label>
            <select
              value={ageGroup}
              onChange={(e) => setAgeGroup(e.target.value as any)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="0-12">0-12 bulan</option>
              <option value="12-36">12-36 bulan</option>
              <option value="36-60">36-60 bulan</option>
            </select>
          </div>
        </div>

        {/* Chart */}
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={24} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900">
            Grafik {selectedMetric === 'weight' ? 'Berat Badan' : 'Tinggi Badan'} vs Standar WHO
          </h2>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={currentData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              label={{ value: 'Usia (bulan)', position: 'insideBottom', offset: -5 }}
            />
            <YAxis
              label={{
                value: selectedMetric === 'weight' ? 'Berat (kg)' : 'Tinggi (cm)',
                angle: -90,
                position: 'insideLeft'
              }}
            />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="min"
              stroke="#ef4444"
              strokeDasharray="5 5"
              name="Batas Bawah"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="max"
              stroke="#ef4444"
              strokeDasharray="5 5"
              name="Batas Atas"
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="standard"
              stroke="#10b981"
              strokeWidth={3}
              name="Standar WHO"
            />
            <Line
              type="monotone"
              dataKey="patient1"
              stroke="#3b82f6"
              strokeWidth={2}
              name="Ahmad Fauzi"
            />
            <Line
              type="monotone"
              dataKey="patient2"
              stroke="#8b5cf6"
              strokeWidth={2}
              name="Zahra Amelia"
            />
            <Line
              type="monotone"
              dataKey="patient3"
              stroke="#f59e0b"
              strokeWidth={2}
              name="Budi Santoso"
            />
          </LineChart>
        </ResponsiveContainer>

        <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-900">
            <strong>Catatan:</strong> Garis hijau menunjukkan standar WHO. Garis merah putus-putus menunjukkan batas normal.
            Anak yang berada di bawah batas bawah perlu mendapat perhatian khusus.
          </p>
        </div>
      </div>
    </div>
  );
}
