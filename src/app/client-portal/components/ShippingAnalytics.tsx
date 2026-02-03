import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface AnalyticsData {
  month: string;
  shipments: number;
  cost: number;
}

interface ShippingAnalyticsProps {
  data: AnalyticsData[];
}

const ShippingAnalytics = ({ data }: ShippingAnalyticsProps) => {
  return (
    <div className="bg-card rounded-lg shadow-sm border border-border p-6">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-bold text-primary mb-2">
          Shipping Analytics
        </h2>
        <p className="text-sm text-muted-foreground">
          Monthly shipment volume and cost trends
        </p>
      </div>
      <div className="w-full h-80" aria-label="Monthly Shipping Analytics Chart">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis
              dataKey="month"
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis
              yAxisId="left"
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{
                value: 'Shipments',
                angle: -90,
                position: 'insideLeft',
                style: { fill: '#6B7280', fontSize: 12 },
              }}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fill: '#6B7280', fontSize: 12 }}
              axisLine={{ stroke: '#E5E7EB' }}
              label={{
                value: 'Cost ($K)',
                angle: 90,
                position: 'insideRight',
                style: { fill: '#6B7280', fontSize: 12 },
              }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                padding: '12px',
              }}
              labelStyle={{ color: '#1A2B3D', fontWeight: 600, marginBottom: '8px' }}
            />
            <Legend
              wrapperStyle={{ paddingTop: '20px' }}
              iconType="circle"
            />
            <Bar
              yAxisId="left"
              dataKey="shipments"
              fill="#4A90E2"
              radius={[8, 8, 0, 0]}
              name="Shipments"
            />
            <Bar
              yAxisId="right"
              dataKey="cost"
              fill="#F57C00"
              radius={[8, 8, 0, 0]}
              name="Cost ($K)"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ShippingAnalytics;