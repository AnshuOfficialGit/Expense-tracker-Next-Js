"use client";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  MoreHorizontal,
  Users,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar,
  DollarSign,
} from "lucide-react";
import { toast } from "react-toastify";
import userService from "@/mvc/services/users/users";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";

const roles = ["Employee", "Manager", "Admin", "Finance Manager"];
const departments = [
  "Marketing",
  "Sales",
  "IT",
  "HR",
  "Finance",
  "Operations",
  "Legal",
];

const statusColors: Record<string, string> = {
  active: "bg-green-100 text-green-800 border-green-200",
  inactive: "bg-gray-100 text-gray-800 border-gray-200",
};
export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<(typeof users)[0] | null>(
    null
  );
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const fetchUser = async () => {
    try {
      const response = await userService.listUsers(page, limit);

      setUsers(response.data.data);
      setTotalPages(response.data.pagination.totalPages);
    } catch (error) {}
  };
  useEffect(() => {
    fetchUser();
  }, [page]);
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user?.user_id?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user?.user_id?.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "all" || user?.user_id?.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  const activeUsers = users.filter(
    (user) => user?.user_id?.status === "active"
  ).length;
  const totalExpenses = users.reduce(
    (sum, user) => sum + user.totalExpenses,
    0
  );
  const avgExpensePerUser = totalExpenses / users.length;
  const initialValues = {
    name: "",
    email: "",
    password: "",
    mobile: "",
  };
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required!"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required!"),
    password: Yup.string().required("Password is required!"),
    mobile: Yup.string()
      .matches(/^[0-9]+$/, "Mobile must be digits only")
      .required("Mobile is required!"),
  });
  const formik = useFormik({
    initialValues: initialValues,
    validationSchema: validationSchema,
    async onSubmit(values, { resetForm }) {
      try {
        setIsLoading(true);
        const response: any = await userService.addUsers(values);
        console.log("Response ", response.status);
        if (response?.data?.status === 201) {
          toast.success(response?.data?.message);
          setTimeout(() => {
            setIsLoading(false);
            router.push("/users");
          }, 1500);
          setIsAddDialogOpen(false);
          resetForm();
          fetchUser();
        } else if (response?.status === 400) {
          toast.error(response.response?.data?.message);
          setIsLoading(false);
        } else {
          toast.error(response?.data?.message || "Validation Issue!!");
          setIsLoading(false);
        }
      } catch (error) {
        setIsLoading(false);
        toast.error("Something went wrong!!");
      }
    },
  });
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-card-foreground">
            User Management
          </h1>
          <p className="text-muted-foreground">Manage users.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Plus className="mr-2 h-4 w-4" />
              {editingUser ? "Edit User" : "Add User"}
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg rounded-lg p-6 bg-white shadow-lg">
            <DialogHeader>
              <DialogTitle className="text-lg font-semibold text-gray-900">
                {editingUser ? "Edit User" : "Add New User"}
              </DialogTitle>
              <p className="text-sm text-gray-500">
                Fill in the details to {editingUser ? "update" : "add"} a user.
              </p>
            </DialogHeader>

            <form onSubmit={formik.handleSubmit} className="mt-4 space-y-4">
              {/* Name & Email */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Enter full name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {formik.touched.name && formik.errors.name && (
                    <p className="text-sm text-red-500">{formik.errors.name}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="Please enter your email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-sm text-red-500">
                      {formik.errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Password & Phone */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    name="password"
                    placeholder="Please enter password"
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {formik.touched.password && formik.errors.password && (
                    <p className="text-sm text-red-500">
                      {formik.errors.password}
                    </p>
                  )}
                </div>
                <div className="space-y-1">
                  <Label htmlFor="mobile">Mobile</Label>
                  <Input
                    id="mobile"
                    name="mobile"
                    placeholder="Please enter mobile number"
                    value={formik.values.mobile}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className="w-full border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  {formik.touched.mobile && formik.errors.mobile && (
                    <p className="text-sm text-red-500">
                      {formik.errors.mobile}
                    </p>
                  )}
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setIsAddDialogOpen(false);
                    setEditingUser(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={isLoading}
                >
                  {isLoading
                    ? "Saving..."
                    : editingUser
                    ? "Update User"
                    : "Add User"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:space-y-0 lg:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* Users table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-card-foreground">
            All Users ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                    User
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                    Contact
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                    Status
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                    Expenses
                  </th>
                  <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">
                    Last Activity
                  </th>
                  <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-border/50 hover:bg-muted/20"
                  >
                    <td className="py-3 px-2">
                      <div className="flex items-center space-x-3">
                        <Avatar className="h-8 w-8">
                          <AvatarImage
                            src={user?.avatar || "/placeholder.svg"}
                          />
                          <AvatarFallback>
                            {user?.user_id?.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {user?.user_id?.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Joined{" "}
                            {new Date(
                              user?.user_id?.createdAt
                            ).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="space-y-1">
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Mail className="mr-1 h-3 w-3" />
                          {user?.user_id?.email}
                        </div>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Phone className="mr-1 h-3 w-3" />
                          {user?.mobile}
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <Badge
                        variant="outline"
                        className={statusColors[user?.user_id?.status]}
                      >
                        {/* {user?.user_id?.status} */}
                        {user?.user_id?.status.charAt(0).toUpperCase() +
                          user?.user_id?.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-3 px-2">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          ${user?.totalExpenses?.toLocaleString() || 0}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user?.expenseCount} expenses
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-2">
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Calendar className="mr-1 h-3 w-3" />
                        {new Date(user.updatedAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-3 px-2 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => {
                              setEditingUser(user);
                              setIsAddDialogOpen(true);
                            }}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit User
                          </DropdownMenuItem>
                          <DropdownMenuItem>View Expenses</DropdownMenuItem>
                          <DropdownMenuItem>Reset Password</DropdownMenuItem>
                          <DropdownMenuItem>
                            {user.status === "active" ? "Suspend" : "Activate"}
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete User
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-center items-center space-x-2 mt-4">
              {/* Prev */}
              <Button
                onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
                disabled={page === 1}
                variant="outline"
              >
                Prev
              </Button>

              {/* First 5 pages */}
              {[1, 2, 3, 4, 5].map(
                (p) =>
                  p <= totalPages && (
                    <Button
                      key={p}
                      variant={p === page ? "default" : "outline"}
                      onClick={() => setPage(p)}
                    >
                      {p}
                    </Button>
                  )
              )}

              {/* Dots if more pages */}
              {totalPages > 6 && <span className="px-2">...</span>}

              {/* Last Page */}
              {totalPages > 5 && (
                <Button
                  variant={page === totalPages ? "default" : "outline"}
                  onClick={() => setPage(totalPages)}
                >
                  {totalPages}
                </Button>
              )}

              {/* Next */}
              <Button
                onClick={() =>
                  setPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={page === totalPages}
                variant="outline"
              >
                Next
              </Button>
            </div>
          </div>
          {filteredUsers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-muted-foreground">
                No users found matching your criteria.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
