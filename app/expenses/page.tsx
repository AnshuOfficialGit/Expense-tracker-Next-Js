import { DashboardLayout } from "@/components/dashboard-layout"
import { ExpenseManagement } from "@/components/expense-management"

export default function ExpensesPage() {
  return (
    <DashboardLayout>
      <ExpenseManagement />
    </DashboardLayout>
  )
}
