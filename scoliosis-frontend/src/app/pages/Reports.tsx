import { motion } from 'motion/react';
import { Download, Eye, Calendar, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { useNavigate } from 'react-router';

type Report = {
  id: string;
  name: string;
  date: string;
  riskLevel: 'Low' | 'Moderate' | 'High';
  curvature: number;
};

export function Reports() {
  const navigate = useNavigate();

  const reports: Report[] = [
    { id: '1', name: 'Screening Report #1', date: '2026-04-01', riskLevel: 'Moderate', curvature: 18 },
    { id: '2', name: 'Follow-up Scan #1', date: '2026-03-15', riskLevel: 'Moderate', curvature: 17 },
    { id: '3', name: 'Initial Assessment', date: '2026-02-28', riskLevel: 'Low', curvature: 12 },
    { id: '4', name: 'Monthly Check #2', date: '2026-02-01', riskLevel: 'Low', curvature: 11 },
    { id: '5', name: 'First Screening', date: '2026-01-15', riskLevel: 'Low', curvature: 10 },
  ];

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'Low':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getTrendIcon = (current: number, index: number) => {
    if (index === reports.length - 1) return <Minus className="w-4 h-4 text-gray-400" />;
    const previous = reports[index + 1].curvature;
    if (current > previous) return <TrendingUp className="w-4 h-4 text-red-500" />;
    if (current < previous) return <TrendingDown className="w-4 h-4 text-accent" />;
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-3xl lg:text-5xl mb-2">Reports History</h2>
              <p className="text-lg text-muted-foreground">
                View and track your past screening results
              </p>
            </div>
            <button
              onClick={() => navigate('/upload')}
              className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-primary/90 transition-colors hidden sm:block"
            >
              New Screening
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid lg:grid-cols-4 gap-6 mb-8"
        >
          <div className="bg-white rounded-xl shadow-lg border border-border p-6">
            <p className="text-sm text-muted-foreground mb-1">Total Scans</p>
            <p className="text-3xl font-bold text-primary">{reports.length}</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg border border-border p-6">
            <p className="text-sm text-muted-foreground mb-1">Latest Result</p>
            <p className="text-3xl font-bold text-yellow-600">Moderate</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg border border-border p-6">
            <p className="text-sm text-muted-foreground mb-1">Current Curve</p>
            <p className="text-3xl font-bold text-secondary">18°</p>
          </div>
          <div className="bg-white rounded-xl shadow-lg border border-border p-6">
            <p className="text-sm text-muted-foreground mb-1">Trend</p>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-6 h-6 text-red-500" />
              <p className="text-3xl font-bold text-red-500">+6°</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-xl border border-border overflow-hidden"
        >
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-border">
                <tr>
                  <th className="px-6 py-4 text-left font-semibold">Report Name</th>
                  <th className="px-6 py-4 text-left font-semibold">Date</th>
                  <th className="px-6 py-4 text-left font-semibold">Risk Level</th>
                  <th className="px-6 py-4 text-left font-semibold">Curvature</th>
                  <th className="px-6 py-4 text-left font-semibold">Trend</th>
                  <th className="px-6 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reports.map((report, idx) => (
                  <motion.tr
                    key={report.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4">{report.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {report.date}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColor(report.riskLevel)}`}>
                        {report.riskLevel}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold">{report.curvature}°</td>
                    <td className="px-6 py-4">{getTrendIcon(report.curvature, idx)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => navigate('/result')}
                          className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors"
                          title="View Report"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          className="p-2 text-secondary hover:bg-secondary/10 rounded-lg transition-colors"
                          title="Download Report"
                        >
                          <Download className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden divide-y divide-border">
            {reports.map((report, idx) => (
              <motion.div
                key={report.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-6"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold mb-1">{report.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      {report.date}
                    </div>
                  </div>
                  {getTrendIcon(report.curvature, idx)}
                </div>
                <div className="flex items-center gap-4 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getRiskColor(report.riskLevel)}`}>
                    {report.riskLevel}
                  </span>
                  <span className="font-semibold">{report.curvature}°</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => navigate('/result')}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button className="flex-1 px-4 py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    Download
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-6 bg-blue-50 border border-blue-200 rounded-xl"
        >
          <h4 className="font-semibold text-blue-900 mb-2">Track Your Progress</h4>
          <p className="text-sm text-blue-800">
            Regular monitoring helps detect changes early. We recommend screening every 3-6 months, especially during growth spurts.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
