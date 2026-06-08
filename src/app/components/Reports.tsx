import { useState } from 'react';
import { FileText, Download, Calendar, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';

export function Reports() {
  const [reportType, setReportType] = useState<'monthly' | 'quarterly' | 'yearly'>('monthly');
  const [selectedMonth, setSelectedMonth] = useState('2026-05');

  const monthlyData = {
    period: 'Mei 2026',
    totalVisits: 145,
    newPatients: 12,
    totalPatients: 156,
    statistics: {
      children: { total: 78, normal: 64, attention: 11, critical: 3 },
      mothers: { total: 42, normal: 38, attention: 3, critical: 1 },
      elderly: { total: 36, normal: 28, attention: 6, critical: 2 },
    },
    services: [
      { name: 'Penimbangan & Pengukuran', count: 98 },
      { name: 'Imunisasi', count: 32 },
      { name: 'Pemeriksaan Ibu Hamil/Menyusui', count: 28 },
      { name: 'Pemeriksaan Lansia', count: 24 },
      { name: 'Konseling Gizi', count: 18 },
      { name: 'Pemberian Vitamin', count: 45 },
    ],
    categoryData: [
      { name: 'Anak', value: 78, color: '#10b981' },
      { name: 'Ibu', value: 42, color: '#ec4899' },
      { name: 'Lansia', value: 36, color: '#8b5cf6' },
    ],
    healthStatus: [
      { category: 'Anak', normal: 64, attention: 11, critical: 3 },
      { category: 'Ibu', normal: 38, attention: 3, critical: 1 },
      { category: 'Lansia', normal: 28, attention: 6, critical: 2 },
    ],
  };

  const handleDownloadReport = () => {
    alert('Laporan sedang diunduh dalam format PDF...');
  };

  const handlePrintReport = () => {
    window.print();
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Laporan Kegiatan</h1>
        <p className="text-gray-600 mt-2">Laporan dan statistik kegiatan Posyandu</p>
      </div>

      {/* Report Controls */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Periode Laporan</label>
            <div className="flex gap-2">
              {(['monthly', 'quarterly', 'yearly'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setReportType(type)}
                  className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                    reportType === type
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {type === 'monthly' && 'Bulanan'}
                  {type === 'quarterly' && 'Triwulan'}
                  {type === 'yearly' && 'Tahunan'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Pilih Bulan</label>
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleDownloadReport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download size={20} />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrintReport}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <FileText size={20} />
              <span>Cetak</span>
            </button>
          </div>
        </div>
      </div>

      {/* Report Header */}
      <div className="bg-white rounded-lg border border-gray-200 p-8 mb-6 print:shadow-none">
        <div className="text-center mb-6 pb-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">LAPORAN KEGIATAN POSYANDU</h2>
          <p className="text-lg text-gray-700">Periode: {monthlyData.period}</p>
          <p className="text-sm text-gray-600 mt-2">Posyandu Melati - Kelurahan Sukamaju</p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 text-center">
            <div className="text-3xl font-bold text-blue-900 mb-1">{monthlyData.totalVisits}</div>
            <div className="text-sm text-blue-700">Total Kunjungan</div>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200 text-center">
            <div className="text-3xl font-bold text-green-900 mb-1">{monthlyData.totalPatients}</div>
            <div className="text-sm text-green-700">Total Pasien</div>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200 text-center">
            <div className="text-3xl font-bold text-purple-900 mb-1">{monthlyData.newPatients}</div>
            <div className="text-sm text-purple-700">Pasien Baru</div>
          </div>
          <div className="p-4 bg-orange-50 rounded-lg border border-orange-200 text-center">
            <div className="text-3xl font-bold text-orange-900 mb-1">
              {monthlyData.statistics.children.critical + monthlyData.statistics.mothers.critical + monthlyData.statistics.elderly.critical}
            </div>
            <div className="text-sm text-orange-700">Kasus Kritis</div>
          </div>
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Category Distribution */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-600" />
              Distribusi Pasien per Kategori
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={monthlyData.categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, percent }) => `${name}: ${value} (${(percent * 100).toFixed(0)}%)`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {monthlyData.categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Health Status */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <BarChart3 size={20} className="text-blue-600" />
              Status Kesehatan per Kategori
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyData.healthStatus}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="normal" fill="#10b981" name="Normal" />
                <Bar dataKey="attention" fill="#f59e0b" name="Perlu Perhatian" />
                <Bar dataKey="critical" fill="#ef4444" name="Kritis" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Services Table */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Jenis Layanan yang Diberikan</h3>
          <div className="overflow-hidden border border-gray-200 rounded-lg">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">No</th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Jenis Layanan</th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Jumlah</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {monthlyData.services.map((service, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-gray-700">{idx + 1}</td>
                    <td className="px-6 py-4 text-gray-900">{service.name}</td>
                    <td className="px-6 py-4 text-right text-gray-900 font-medium">{service.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detailed Statistics */}
        <div className="mb-8">
          <h3 className="font-semibold text-gray-900 mb-4">Statistik Detail per Kategori</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-green-900 mb-3">👶 Anak (0-5 tahun)</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-medium">{monthlyData.statistics.children.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Normal:</span>
                  <span className="text-green-600 font-medium">{monthlyData.statistics.children.normal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Perlu Perhatian:</span>
                  <span className="text-yellow-600 font-medium">{monthlyData.statistics.children.attention}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Kritis:</span>
                  <span className="text-red-600 font-medium">{monthlyData.statistics.children.critical}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-pink-900 mb-3">🤱 Ibu Menyusui</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-medium">{monthlyData.statistics.mothers.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Normal:</span>
                  <span className="text-green-600 font-medium">{monthlyData.statistics.mothers.normal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Perlu Perhatian:</span>
                  <span className="text-yellow-600 font-medium">{monthlyData.statistics.mothers.attention}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Kritis:</span>
                  <span className="text-red-600 font-medium">{monthlyData.statistics.mothers.critical}</span>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-medium text-purple-900 mb-3">👴 Lansia</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total:</span>
                  <span className="font-medium">{monthlyData.statistics.elderly.total}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Normal:</span>
                  <span className="text-green-600 font-medium">{monthlyData.statistics.elderly.normal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Perlu Perhatian:</span>
                  <span className="text-yellow-600 font-medium">{monthlyData.statistics.elderly.attention}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Kritis:</span>
                  <span className="text-red-600 font-medium">{monthlyData.statistics.elderly.critical}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-gray-200">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <div>
              <p>Dicetak pada: {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="text-right">
              <p className="mb-16">Kader Posyandu,</p>
              <p className="font-semibold text-gray-900">_________________</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
