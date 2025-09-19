"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Edit, Trash2, MoreHorizontal, FolderOpen, TrendingUp, DollarSign } from "lucide-react"

const categories = [
  {
    id: 1,
    name: "Food & Dining",
    description: "Restaurant meals, groceries, and food-related expenses",
    color: "hsl(var(--chart-1))",
    totalExpenses: 3567.89,
    expenseCount: 45,
    budgetLimit: 4000,
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: 2,
    name: "Transportation",
    description: "Gas, public transport, taxi, and vehicle maintenance",
    color: "hsl(var(--chart-2))",
    totalExpenses: 2134.5,
    expenseCount: 28,
    budgetLimit: 2500,
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: 3,
    name: "Shopping",
    description: "Clothing, electronics, and general purchases",
    color: "hsl(var(--chart-3))",
    totalExpenses: 1876.25,
    expenseCount: 32,
    budgetLimit: 2000,
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: 4,
    name: "Entertainment",
    description: "Movies, games, subscriptions, and leisure activities",
    color: "hsl(var(--chart-4))",
    totalExpenses: 1245.75,
    expenseCount: 19,
    budgetLimit: 1500,
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: 5,
    name: "Bills & Utilities",
    description: "Electricity, water, internet, and recurring bills",
    color: "hsl(var(--chart-5))",
    totalExpenses: 2890.0,
    expenseCount: 12,
    budgetLimit: 3000,
    isActive: true,
    createdAt: "2024-01-01",
  },
  {
    id: 6,
    name: "Healthcare",
    description: "Medical expenses, pharmacy, and health insurance",
    color: "hsl(var(--accent))",
    totalExpenses: 567.3,
    expenseCount: 8,
    budgetLimit: 1000,
    isActive: true,
    createdAt: "2024-01-02",
  },
  {
    id: 7,
    name: "Travel",
    description: "Business trips, vacations, and travel-related costs",
    color: "hsl(var(--primary))",
    totalExpenses: 0,
    expenseCount: 0,
    budgetLimit: 5000,
    isActive: false,
    createdAt: "2024-01-03",
  },
  {
    id: 8,
    name: "Office Supplies",
    description: "Stationery, equipment, and office-related purchases",
    color: "hsl(var(--secondary))",
    totalExpenses: 234.67,
    expenseCount: 5,
    budgetLimit: 500,
    isActive: true,
    createdAt: "2024-01-05",
  },
]

const colorOptions = [
  { name: "Blue", value: "hsl(var(--chart-1))" },
  { name: "Teal", value: "hsl(var(--chart-2))" },
  { name: "Orange", value: "hsl(var(--chart-3))" },
  { name: "Green", value: "hsl(var(--chart-4))" },
  { name: "Red", value: "hsl(var(--chart-5))" },
  { name: "Purple", value: "hsl(var(--accent))" },
  { name: "Navy", value: "hsl(var(--primary))" },
  { name: "Gray", value: "hsl(var(--secondary))" },
]

export function CategoryManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingCategory, setEditingCategory] = useState<(typeof categories)[0] | null>(null)

  const filteredCategories = categories.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" && category.isActive) ||
      (statusFilter === "inactive" && !category.isActive)

    return matchesSearch && matchesStatus
  })

  const totalBudget = categories.reduce((sum, cat) => sum + cat.budgetLimit, 0)
  const totalSpent = categories.reduce((sum, cat) => sum + cat.totalExpenses, 0)
  const activeCategories = categories.filter((cat) => cat.isActive).length

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">Category Management</h1>
          <p className="text-muted-foreground">Organize and manage expense categories</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              Add Category
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>{editingCategory ? "Edit Category" : "Add New Category"}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Category Name</Label>
                <Input id="name" placeholder="Enter category name" defaultValue={editingCategory?.name || ""} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Enter category description"
                  defaultValue={editingCategory?.description || ""}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="color">Color</Label>
                  <Select defaultValue={editingCategory?.color || colorOptions[0].value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select color" />
                    </SelectTrigger>
                    <SelectContent>
                      {colorOptions.map((color) => (
                        <SelectItem key={color.value} value={color.value}>
                          <div className="flex items-center space-x-2">
                            <div className="w-4 h-4 rounded-full border" style={{ backgroundColor: color.value }} />
                            <span>{color.name}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="budget">Budget Limit</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      id="budget"
                      type="number"
                      placeholder="0.00"
                      className="pl-10"
                      defaultValue={editingCategory?.budgetLimit || ""}
                    />
                  </div>
                </div>
              </div>
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  variant="outline"
                  onClick={() => {
                    setIsAddDialogOpen(false)
                    setEditingCategory(null)
                  }}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setIsAddDialogOpen(false)
                    setEditingCategory(null)
                  }}
                >
                  {editingCategory ? "Update Category" : "Add Category"}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Categories</CardTitle>
            <FolderOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{activeCategories}</div>
            <p className="text-xs text-muted-foreground">{categories.length - activeCategories} inactive</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Budget</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">${totalBudget.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Across all categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Budget Utilization</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">
              {Math.round((totalSpent / totalBudget) * 100)}%
            </div>
            <p className="text-xs text-muted-foreground">${totalSpent.toLocaleString()} spent</p>
          </CardContent>
        </Card>
      </div>

      {/* Search and filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col space-y-4 md:flex-row md:items-center md:space-y-0 md:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="active">Active Only</SelectItem>
                <SelectItem value="inactive">Inactive Only</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Categories grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredCategories.map((category) => (
          <Card key={category.id} className="relative">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }} />
                  <CardTitle className="text-lg text-card-foreground">{category.name}</CardTitle>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant={category.isActive ? "default" : "secondary"}>
                    {category.isActive ? "Active" : "Inactive"}
                  </Badge>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => {
                          setEditingCategory(category)
                          setIsAddDialogOpen(true)
                        }}
                      >
                        <Edit className="mr-2 h-4 w-4" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuItem>{category.isActive ? "Deactivate" : "Activate"}</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{category.description}</p>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Budget Usage</span>
                  <span className="font-medium">
                    ${category.totalExpenses.toLocaleString()} / ${category.budgetLimit.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min((category.totalExpenses / category.budgetLimit) * 100, 100)}%`,
                      backgroundColor:
                        category.totalExpenses > category.budgetLimit ? "hsl(var(--destructive))" : category.color,
                    }}
                  />
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{category.expenseCount} expenses</span>
                  <span>{Math.round((category.totalExpenses / category.budgetLimit) * 100)}% used</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <p className="text-muted-foreground">No categories found matching your criteria.</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
