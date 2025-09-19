"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Edit, Trash2, Eye, MoreHorizontal } from "lucide-react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

const recentExpenses = [
  {
    id: 1,
    date: "2024-01-15",
    amount: 45.99,
    category: "Food & Dining",
    description: "Lunch at Italian Restaurant",
    user: "John Doe",
    receipt: true,
  },
  {
    id: 2,
    date: "2024-01-14",
    amount: 89.5,
    category: "Transportation",
    description: "Gas Station Fill-up",
    user: "Jane Smith",
    receipt: false,
  },
  {
    id: 3,
    date: "2024-01-14",
    amount: 234.0,
    category: "Shopping",
    description: "Office Supplies Purchase",
    user: "Mike Johnson",
    receipt: true,
  },
  {
    id: 4,
    date: "2024-01-13",
    amount: 15.99,
    category: "Entertainment",
    description: "Movie Tickets",
    user: "Sarah Wilson",
    receipt: true,
  },
  {
    id: 5,
    date: "2024-01-12",
    amount: 125.0,
    category: "Bills & Utilities",
    description: "Internet Bill",
    user: "Admin User",
    receipt: false,
  },
]

const categoryColors: Record<string, string> = {
  "Food & Dining": "bg-chart-1/10 text-chart-1 border-chart-1/20",
  Transportation: "bg-chart-2/10 text-chart-2 border-chart-2/20",
  Shopping: "bg-chart-3/10 text-chart-3 border-chart-3/20",
  Entertainment: "bg-chart-4/10 text-chart-4 border-chart-4/20",
  "Bills & Utilities": "bg-chart-5/10 text-chart-5 border-chart-5/20",
}

export function RecentExpensesTable() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-card-foreground">Recent Expenses</CardTitle>
        <Button variant="outline" size="sm">
          View All
        </Button>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Date</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Amount</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Category</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Description</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">User</th>
                <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Receipt</th>
                <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {recentExpenses.map((expense) => (
                <tr key={expense.id} className="border-b border-border/50 hover:bg-muted/20">
                  <td className="py-3 px-2 text-sm text-foreground">{new Date(expense.date).toLocaleDateString()}</td>
                  <td className="py-3 px-2 text-sm font-medium text-foreground">${expense.amount.toFixed(2)}</td>
                  <td className="py-3 px-2">
                    <Badge
                      variant="outline"
                      className={categoryColors[expense.category] || "bg-muted/10 text-muted-foreground"}
                    >
                      {expense.category}
                    </Badge>
                  </td>
                  <td className="py-3 px-2 text-sm text-foreground max-w-48 truncate">{expense.description}</td>
                  <td className="py-3 px-2">
                    <div className="flex items-center space-x-2">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback className="text-xs">
                          {expense.user
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-foreground">{expense.user}</span>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <Badge variant={expense.receipt ? "default" : "secondary"} className="text-xs">
                      {expense.receipt ? "Yes" : "No"}
                    </Badge>
                  </td>
                  <td className="py-3 px-2 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
