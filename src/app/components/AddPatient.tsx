import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Save } from 'lucide-react';

export function AddPatient() {
  const navigate = useNavigate();
  const [category, setCategory] = useState<'Anak' | 'Ibu' | 'Lansia'>('Anak');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Data pasien berhasil disimpan!');
    navigate('/patients');
  };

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
        <h1 className="text-3xl font-bold text-gray-900">Tambah Pasien Baru</h1>
        <p className="text-gray-600 mt-2">Masukkan data pasien baru</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg border border-gray-200 p-6 max-w-3xl">
        {/* Category Selection */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-gray-900 mb-3">Kategori Pasien</label>
          <div className="flex gap-4">
            {(['Anak', 'Ibu', 'Lansia'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`flex-1 py-3 px-4 rounded-lg border-2 transition-colors ${
                  category === cat
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {cat === 'Anak' && '👶 Anak (0-5 tahun)'}
                {cat === 'Ibu' && '🤱 Ibu Menyusui'}
                {cat === 'Lansia' && '👴 Lansia'}
              </button>
            ))}
          </div>
        </div>

        {/* Basic Information */}
        <div className="space-y-4 mb-6">
          <h3 className="font-semibold text-gray-900">Informasi Dasar</h3>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Nama Lengkap</label>
            <input
              type="text"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Masukkan nama lengkap"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Tanggal Lahir</label>
              <input
                type="date"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Jenis Kelamin</label>
              <select
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Pilih</option>
                <option value="L">Laki-laki</option>
                <option value="P">Perempuan</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Alamat</label>
            <textarea
              required
              rows={3}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Masukkan alamat lengkap"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-700 mb-2">Nomor Telepon Orang Tua/Wali</label>
            <input
              type="tel"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="08xx xxxx xxxx"
            />
          </div>
        </div>

        {/* Health Measurements */}
        <div className="space-y-4 mb-6">
          <h3 className="font-semibold text-gray-900">Pengukuran Awal</h3>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-gray-700 mb-2">Berat Badan (kg)</label>
              <input
                type="number"
                step="0.1"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0.0"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Tinggi Badan (cm)</label>
              <input
                type="number"
                step="0.1"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="0.0"
              />
            </div>
            {category === 'Anak' && (
              <div>
                <label className="block text-sm text-gray-700 mb-2">Lingkar Kepala (cm)</label>
                <input
                  type="number"
                  step="0.1"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0.0"
                />
              </div>
            )}
            {category === 'Lansia' && (
              <div>
                <label className="block text-sm text-gray-700 mb-2">Tekanan Darah</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="120/80"
                />
              </div>
            )}
          </div>
        </div>

        {/* Category-specific fields */}
        {category === 'Anak' && (
          <div className="space-y-4 mb-6">
            <h3 className="font-semibold text-gray-900">Informasi Imunisasi</h3>
            <div>
              <label className="block text-sm text-gray-700 mb-2">Status Imunisasi</label>
              <div className="space-y-2">
                {['BCG', 'Polio', 'DPT', 'Campak', 'Hepatitis B'].map((vaccine) => (
                  <label key={vaccine} className="flex items-center gap-2">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                    <span className="text-gray-700">{vaccine}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        )}

        {category === 'Ibu' && (
          <div className="space-y-4 mb-6">
            <h3 className="font-semibold text-gray-900">Informasi Menyusui</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-700 mb-2">Usia Bayi (bulan)</label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-700 mb-2">Status ASI Eksklusif</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="">Pilih</option>
                  <option value="ya">Ya</option>
                  <option value="tidak">Tidak</option>
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Save size={20} />
            <span>Simpan Data Pasien</span>
          </button>
          <button
            type="button"
            onClick={() => navigate('/patients')}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
}
