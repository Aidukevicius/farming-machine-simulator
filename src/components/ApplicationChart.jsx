import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import './ApplicationChart.css';

export function ApplicationChart({ history, unit = 'kg/ha', rateMin = 50, rateMax = 400 }) {
  const data = history.map((val, i) => ({
    time: i,
    rate: val,
  }));

  return (
    <section className="application-chart">
      <h2 className="application-chart__title">Rate Over Time</h2>
      <div className="application-chart__container">
        <ResponsiveContainer width="100%" height={140}>
          <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <XAxis
              dataKey="time"
              tick={false}
              axisLine={false}
            />
            <YAxis
              domain={[rateMin, rateMax]}
              tick={{ fontSize: 10, fill: 'var(--display-label)' }}
              axisLine={{ stroke: 'var(--panel-border)' }}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--panel-bg)',
                border: '1px solid var(--panel-border)',
                borderRadius: '2px',
                fontSize: '0.75rem',
                color: '#ffffff',
              }}
              formatter={(value) => [`${value} ${unit}`, 'Rate']}
              labelFormatter={() => ''}
            />
            <Line
              type="monotone"
              dataKey="rate"
              stroke="var(--display-accent)"
              strokeWidth={2}
              dot={false}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
