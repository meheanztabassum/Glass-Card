import React, {useState, useEffect} from 'react'

const mockMetrics = [

  {id: 1, title: "Active Nodes", value:"12,84", trend:12},
  {id: 2, title: "Data Throughput", value:"85.2 GB", trend: -3},
  {id: 3, title: "System Latency", value:"24ms", trend: 8},
];

const MetricCard = ({ title, value, trend }) => (
  <div className='bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-xl hover:border-blue-500/50 transition-all duration-300'>
    <p className='text-gray-400 text-xs font-bold uppercase tracking-widest mb-2'>{title}</p>
    <h3 className='text-3xl font-mono text-white'>{value}</h3>
    <div className={`mt-4 inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${trend > 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}>
      {trend > 0 ? '↗' : '↘'} {Math.abs(trend)}%
    </div>
  </div>
);


function GlassCard() {

  const [metrics, setMetrics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      await new Promise(resolve => setTimeout(resolve,1500));
      setMetrics(mockMetrics);
      setLoading(false)
    };
    fetchData();
  }, []);
  
  return (
    <div className='min-h-screen bg-[#0a0a0a] bg-gradient-to-br from-blue-900/20 to-black p-8 text-white font-sans'>
      <header className='mb-12'>
        <h1 className='text-4xl font-black tracking-tighter'>Analytics V2</h1>
        <p className='text-gray-500'>Functional State Management</p>
      </header>
      {loading ? (
        <div className='flex items-center gap-2 text-blue-400 animate-pulse'>
          <div className='w-4 h-4 bg-blue-400 rounded-full'></div>
          <p>Syncing with neural network...</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {metrics.map((item) => (
            <MetricCard
              key={item.id}
              title={item.title}
              value={item.value}
              trend={item.trend}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default GlassCard