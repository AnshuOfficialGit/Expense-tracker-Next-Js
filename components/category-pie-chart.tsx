"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts"

const data = [
  { name: "Food & Dining", value: 3500, color: "hsl(var(--chart-1))" },
  { name: "Transportation", value: 2100, color: "hsl(var(--chart-2))" },
  { name: "Shopping", value: 1800, color: "hsl(var(--chart-3))" },
  { name: "Entertainment", value: 1200, color: "hsl(var(--chart-4))" },
  { name: "Bills & Utilities", value: 2800, color: "hsl(var(--chart-5))" },
  { name: "Healthcare", value: 900, color: "hsl(var(--accent))" },
]

export function CategoryPieChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Category Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={120} paddingAngle={2} dataKey="value">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(value) => [`$${value}`, "Amount"]}
            />
            <Legend
              wrapperStyle={{ fontSize: "12px" }}
              formatter={(value) => <span className="text-foreground">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
