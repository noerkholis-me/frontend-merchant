import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    date: "12/01/2022",
    sales: 43,
  },
  {
    date: "12/02/2022",
    sales: 65,
  },
  {
    date: "12/03/2022",
    sales: 23,
  },
  {
    date: "12/04/2022",
    sales: 65,
  },
  {
    date: "12/05/2022",
    sales: 76,
  },
  {
    date: "12/06/2022",
    sales: 23,
  },
  {
    date: "12/07/2022",
    sales: 132,
  },
];

const TransactionChart = () => {
  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer width={"100%"}>
        <LineChart
          data={data}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="sales"
            stroke="#8884d8"
            textAnchor="Sales"
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TransactionChart;
