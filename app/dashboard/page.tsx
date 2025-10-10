import DashboardLayout from "@/components/dashboard-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ExpenseTrendChart } from "@/components/expense-trend-chart";
import { CategoryPieChart } from "@/components/category-pie-chart";
import { RecentExpensesTable } from "@/components/recent-expenses-table";
import { DollarSign, Users, FolderOpen, TrendingUp } from "lucide-react";

export default function DashboardPage() {
 
  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total Expenses
              </CardTitle>
              <DollarSign className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">
                $12,345.67
              </div>
              <p className="text-xs text-emerald-600 mt-1">
                +2.5% from last month
              </p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Total Categories
              </CardTitle>
              <FolderOpen className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">8</div>
              <p className="text-xs text-slate-500 mt-1">Active categories</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Active Users
              </CardTitle>
              <Users className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">24</div>
              <p className="text-xs text-slate-500 mt-1">Registered users</p>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-600">
                Monthly Budget
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-800">$15,000</div>
              <div className="mt-2">
                <Progress value={82} className="h-2" />
                <p className="text-xs text-slate-500 mt-1">82% utilized</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-800">Expense Trends</CardTitle>
              <CardDescription className="text-slate-600">
                Monthly expense overview
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ExpenseTrendChart />
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-800">
                Category Distribution
              </CardTitle>
              <CardDescription className="text-slate-600">
                Spending by category
              </CardDescription>
            </CardHeader>
            <CardContent>
              <CategoryPieChart />
            </CardContent>
          </Card>
        </div>

        {/* Recent Expenses Table */}
        <Card className="border-slate-200 shadow-sm">
          <CardHeader>
            <CardTitle className="text-slate-800">Recent Expenses</CardTitle>
            <CardDescription className="text-slate-600">
              Latest expense entries
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RecentExpensesTable />
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
