import { useState } from 'react';
import { AlertTriangle, CheckCircle, XCircle, Baby, Heart, UserCheck } from 'lucide-react';
import { Link } from 'react-router';

interface ScreeningResult {
  id: string;
  patientName: string;
  category: 'Anak' | 'Ibu' | 'Lansia';
  age: string;
  issues: ScreeningIssue[];
  riskLevel: 'low' | 'medium' | 'high';
  lastScreening: string;
}

interface ScreeningIssue {
  type: string;
  description: string;
  recommendation: string;
  severity: 'low' | 'medium' | 'high';
}

export function Screening() {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterRisk, setFilterRisk] = useState<string>('all');

  const screeningResults: ScreeningResult[] = [
    {
      id: '1',
      patientName: 'Ahmad Fauzi',
      category: 'Anak',
      age: '3 tahun',
      lastScreening: '2026-05-01',
      riskLevel: 'high',
      issues: [
        {
          type: 'Risiko Stunting',
          description: 'Tinggi badan 88.5 cm (di bawah -2 SD standar WHO untuk usia 36 bulan)',
          recommendation: 'Konsultasi gizi, pemberian makanan bergizi tinggi, monitoring intensif setiap bulan',
          severity: 'high',
        },
        {
          type: 'Berat Badan Kurang',
          description: 'BB/TB berada di zona kuning',
          recommendation: 'Peningkatan asupan kalori dan protein',
          severity: 'medium',
        },
      ],
    },
    {
      id: '2',
      patientName: 'Siti Nurhaliza',
      category: 'Ibu',
      age: '28 tahun',
      lastScreening: '2026-05-01',
      riskLevel: 'medium',
      issues: [
        {
          type: 'Anemia Ringan',
          description: 'Hemoglobin 10.5 g/dL (normal: 12-16 g/dL)',
          recommendation: 'Konsumsi tablet tambah darah, makanan tinggi zat besi',
          severity: 'medium',
        },
      ],
    },
    {
      id: '7',
      patientName: 'Pak Joko',
      category: 'Lansia',
      age: '67 tahun',
      lastScreening: '2026-05-02',
      riskLevel: 'high',
      issues: [
        {
          type: 'Hipertensi',
          description: 'Tekanan darah 160/95 mmHg (normal: <120/80)',
          recommendation: 'Rujukan ke Puskesmas, pembatasan garam, olahraga ringan teratur',
          severity: 'high',
        },
        {
          type: 'Obesitas',
          description: 'BMI 31.5 (obesitas grade 1)',
          recommendation: 'Program penurunan berat badan, diet seimbang',
          severity: 'medium',
        },
      ],
    },
    {
      id: '4',
      patientName: 'Zahra Amelia',
      category: 'Anak',
      age: '2 tahun',
      lastScreening: '2026-05-02',
      riskLevel: 'medium',
      issues: [
        {
          type: 'Imunisasi Tidak Lengkap',
          description: 'BCG belum diberikan',
          recommendation: 'Segera lengkapi imunisasi BCG',
          severity: 'medium',
        },
      ],
    },
    {
      id: '5',
      patientName: 'Dewi Lestari',
      category: 'Ibu',
      age: '32 tahun',
      lastScreening: '2026-05-03',
      riskLevel: 'low',
      issues: [],
    },
    {
      id: '8',
      patientName: 'Bu Aminah',
      category: 'Lansia',
      age: '62 tahun',
      lastScreening: '2026-05-01',
      riskLevel: 'low',
      issues: [],
    },
  ];

  const filteredResults = screeningResults.filter((result) => {
    const matchesCategory = filterCategory === 'all' || result.category === filterCategory;
    const matchesRisk = filterRisk === 'all' || result.riskLevel === filterRisk;
    return matchesCategory && matchesRisk;
  });

  const getRiskBadge = (level: string) => {
    const styles = {
      low: 'bg-green-100 text-green-700 border-green-200',
      medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      high: 'bg-red-100 text-red-700 border-red-200',
    };
    const labels = {
      low: 'Risiko Rendah',
      medium: 'Risiko Sedang',
      high: 'Risiko Tinggi',
    };
    const icons = {
      low: <CheckCircle size={16} />,
      medium: <AlertTriangle size={16} />,
      high: <XCircle size={16} />,
    };

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs border ${styles[level as keyof typeof styles]}`}>
        {icons[level as keyof typeof icons]}
        {labels[level as keyof typeof labels]}
      </span>
    );
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Anak':
        return <Baby size={20} className="text-green-600" />;
      case 'Ibu':
        return <Heart size={20} className="text-pink-600" />;
      case 'Lansia':
        return <UserCheck size={20} className="text-purple-600" />;
    }
  };

  const stats = [
    { label: 'Total Skrining', value: screeningResults.length, color: 'bg-blue-100 text-blue-600' },
    { label: 'Risiko Tinggi', value: screeningResults.filter(r => r.riskLevel === 'high').length, color: 'bg-red-100 text-red-600' },
    { label: 'Risiko Sedang', value: screeningResults.filter(r => r.riskLevel === 'medium').length, color: 'bg-yellow-100 text-yellow-600' },
    { label: 'Normal', value: screeningResults.filter(r => r.riskLevel === 'low').length, color: 'bg-green-100 text-green-600' },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Skrining & Deteksi Dini</h1>
        <p className="text-gray-600 mt-2">Identifikasi risiko kesehatan dan rekomendasi tindak lanjut</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className={`inline-flex p-3 rounded-lg ${stat.color} mb-3`}>
              <AlertTriangle size={24} />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
            <div className="text-sm text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Kategori Pasien</label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Semua Kategori</option>
              <option value="Anak">Anak (0-5 tahun)</option>
              <option value="Ibu">Ibu Menyusui</option>
              <option value="Lansia">Lansia</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-900 mb-2">Tingkat Risiko</label>
            <select
              value={filterRisk}
              onChange={(e) => setFilterRisk(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">Semua Risiko</option>
              <option value="high">Risiko Tinggi</option>
              <option value="medium">Risiko Sedang</option>
              <option value="low">Risiko Rendah</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4">
        {filteredResults.map((result) => (
          <div
            key={result.id}
            className={`bg-white rounded-lg border-2 p-6 ${
              result.riskLevel === 'high'
                ? 'border-red-200'
                : result.riskLevel === 'medium'
                ? 'border-yellow-200'
                : 'border-green-200'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                {getCategoryIcon(result.category)}
                <div>
                  <Link
                    to={`/patients/${result.id}`}
                    className="text-lg font-semibold text-gray-900 hover:text-blue-600"
                  >
                    {result.patientName}
                  </Link>
                  <p className="text-sm text-gray-600">
                    {result.category} • {result.age} • Skrining terakhir: {result.lastScreening}
                  </p>
                </div>
              </div>
              {getRiskBadge(result.riskLevel)}
            </div>

            {result.issues.length > 0 ? (
              <div className="space-y-3">
                {result.issues.map((issue, idx) => (
                  <div
                    key={idx}
                    className={`p-4 rounded-lg border-l-4 ${
                      issue.severity === 'high'
                        ? 'bg-red-50 border-red-500'
                        : issue.severity === 'medium'
                        ? 'bg-yellow-50 border-yellow-500'
                        : 'bg-blue-50 border-blue-500'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        size={20}
                        className={
                          issue.severity === 'high'
                            ? 'text-red-600 mt-1'
                            : issue.severity === 'medium'
                            ? 'text-yellow-600 mt-1'
                            : 'text-blue-600 mt-1'
                        }
                      />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-900 mb-1">{issue.type}</h4>
                        <p className="text-sm text-gray-700 mb-2">{issue.description}</p>
                        <div className="bg-white bg-opacity-60 rounded p-3 border border-gray-200">
                          <p className="text-sm">
                            <span className="font-medium text-gray-900">Rekomendasi:</span>{' '}
                            {issue.recommendation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center gap-2 text-green-700">
                <CheckCircle size={20} />
                <p>Tidak ada masalah kesehatan yang terdeteksi. Kondisi normal.</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredResults.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-12 text-center text-gray-500">
          Tidak ada hasil skrining yang sesuai dengan filter
        </div>
      )}
    </div>
  );
}
