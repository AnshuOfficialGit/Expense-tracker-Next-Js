"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { month: "Jan", expenses: 2400 },
  { month: "Feb", expenses: 1398 },
  { month: "Mar", expenses: 9800 },
  { month: "Apr", expenses: 3908 },
  { month: "May", expenses: 4800 },
  { month: "Jun", expenses: 3800 },
  { month: "Jul", expenses: 4300 },
  { month: "Aug", expenses: 5200 },
  { month: "Sep", expenses: 3100 },
  { month: "Oct", expenses: 4600 },
  { month: "Nov", expenses: 3900 },
  { month: "Dec", expenses: 4100 },
]

export function ExpenseTrendChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-card-foreground">Expense Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis dataKey="month" className="text-muted-foreground" tick={{ fontSize: 12 }} />
            <YAxis className="text-muted-foreground" tick={{ fontSize: 12 }} tickFormatter={(value) => `$${value}`} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
              }}
              formatter={(value) => [`$${value}`, "Expenses"]}
            />
            <Line
              type="monotone"
              dataKey="expenses"
              stroke="hsl(var(--primary))"
              strokeWidth={2}
              dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, fill: "hsl(var(--accent))" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
