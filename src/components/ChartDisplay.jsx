import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Label,
  PieChart,
  Pie,
  Cell,
  LabelList,
  Legend,
} from "recharts";

const COLORS = {
  primary: "#EF4444",
  secondary: "#3B82F6",
  easy: "#10B981", 
  medium: "#FBBF24", 
  hard: "#DC2626", 
};

const ChartDisplay = ({ categoryData, difficultyData }) => {
  const isSingleBar = categoryData.length === 1;
  const barSize = isSingleBar ? 50 : undefined;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 min-h-[450px]">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Question Distribution by Category
        </h2>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={330}>
            <BarChart
              data={categoryData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
            
              <XAxis
                dataKey="name"
                stroke="#333333"
                interval={0}
                angle={-45}
                textAnchor="end"
                height={120} 
                style={{ fontSize: "0.75rem", fill: "#333333" }}
              />

        
              <YAxis dataKey="count" stroke="#333333" allowDecimals={false}>
                <Label
                  value="Number of Questions"
                  angle={-90}
                  position="left"
                  style={{ textAnchor: "middle", fill: "#333333" }}
                />
              </YAxis>


              <Bar
                dataKey="count"
                fill={COLORS.secondary}
                radius={[10, 10, 0, 0]}
                barSize={barSize}
              >
                <LabelList
                  dataKey="count"
                  position="top"
                  style={{ fill: "#333", fontSize: "0.8rem" }}
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-10 text-gray-500">
            No category data for the current filter.
          </div>
        )}
      </div>


      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 min-h-[450px] flex flex-col">
        <h2 className="text-xl font-bold text-gray-800 mb-4">
          Distribution by Difficulty
        </h2>
        {difficultyData.reduce((sum, d) => sum + d.count, 0) > 0 ? (
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={difficultyData}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={120}
                stroke={difficultyData.length === 1 ? "none" : "#fff"}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                labelLine={false}
              >
                {difficultyData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.fill}
                    stroke={difficultyData.length === 1 ? "none" : "#fff"}
                  />
                ))}
              </Pie>
              <Tooltip
                formatter={(value, name, props) => [
                  `${value} questions`,
                  props.payload.name,
                ]}
                contentStyle={{
                  borderRadius: "8px",
                  border: "none",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                }}
              />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-10 text-gray-500">
            No difficulty data for the current filter.
          </div>
        )}
      </div>
    </div>
  );
};

export default ChartDisplay;
