import { Users, Baby, Heart, UserCheck, AlertTriangle, TrendingUp } from 'lucide-react';
import { Link } from 'react-router';

export function Dashboard() {
  const stats = [
    {
      label: 'Total Pasien',
      value: '156',
      icon: Users,
      color: 'bg-blue-100 text-blue-600',
      trend: '+12 bulan ini',
    },
    {
      label: 'Anak (0-5 tahun)',
      value: '78',
      icon: Baby,
      color: 'bg-green-100 text-green-600',
      trend: '50% dari total',
    },
    {
      label: 'Ibu Menyusui',
      value: '42',
      icon: Heart,
      color: 'bg-pink-100 text-pink-600',
      trend: '27% dari total',
    },
    {
      label: 'Lansia',
      value: '36',
      icon: UserCheck,
      color: 'bg-purple-100 text-purple-600',
      trend: '23% dari total',
    },
  ];

  const alerts = [
    { id: 1, name: 'Ahmad Fauzi', issue: 'Risiko Stunting - Tinggi badan di bawah standar', severity: 'high', category: 'Anak' },
    { id: 2, name: 'Siti Nurhaliza', issue: 'Berat badan kurang - Perlu monitoring intensif', severity: 'medium', category: 'Ibu' },
    { id: 3, name: 'Pak Joko', issue: 'Tekanan darah tinggi - 160/95 mmHg', severity: 'high', category: 'Lansia' },
    { id: 4, name: 'Zahra Amelia', issue: 'Imunisasi tertunda - BCG belum lengkap', severity: 'medium', category: 'Anak' },
  ];

  const recentActivities = [
    { id: 1, action: 'Pemeriksaan balita', patient: 'Ahmad Fauzi', time: '30 menit lalu' },
    { id: 2, action: 'Konsultasi ibu hamil', patient: 'Dewi Lestari', time: '1 jam lalu' },
    { id: 3, action: 'Cek tekanan darah', patient: 'Pak Joko', time: '2 jam lalu' },
    { id: 4, action: 'Imunisasi DPT', patient: 'Rina Susanti', time: '3 jam lalu' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Ringkasan kegiatan Posyandu hari ini</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.color}`}>
                  <Icon size={24} />
                </div>
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600 mb-2">{stat.label}</div>
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <TrendingUp size={14} />
                <span>{stat.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alerts */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Peringatan & Deteksi Dini</h2>
            <Link to="/screening" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Lihat Semua
            </Link>
          </div>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === 'high'
                    ? 'bg-red-50 border-red-500'
                    : 'bg-yellow-50 border-yellow-500'
                }`}
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle
                    size={20}
                    className={alert.severity === 'high' ? 'text-red-600' : 'text-yellow-600'}
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-gray-900">{alert.name}</span>
                      <span className="text-xs px-2 py-1 bg-white rounded text-gray-600">
                        {alert.category}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{alert.issue}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Aktivitas Terbaru</h2>
            <Link to="/patients" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
              Lihat Semua
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivities.map((activity) => (
              <div key={activity.id} className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50">
                <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                <div className="flex-1">
                  <p className="text-gray-900 font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.patient}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
