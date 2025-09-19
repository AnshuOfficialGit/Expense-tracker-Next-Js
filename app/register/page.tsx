"use client";
import { toast } from "react-toastify";
import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eye, EyeOff, DollarSign } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import RegisterService from "@/mvc/services/auth/register";
import Link from "next/link";
export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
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
        const response: any = await RegisterService.registerUser(values);
        console.log("Response ", response.status);
        if (response?.data?.status === 201) {
          toast.success(response?.data?.message);
          setTimeout(() => {
            setIsLoading(false);
            router.push("/login");
          }, 1500);
          resetForm();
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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <DollarSign className="w-8 h-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-slate-800">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-slate-600">
              Register to manage your expense
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={formik.handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-slate-700">
                Name
              </Label>
              <Input
                id="name"
                type="text"
                name="name"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.name}
                placeholder="Please enter your name"
                className="border-slate-200 focus:border-primary"
              />
              {formik.touched.name && formik.errors.name && (
                <p className="text-red-500 text-sm">{formik.errors.name}</p>
              )}
            </div>
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-slate-700">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                name="email"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.email}
                placeholder="Please enter your email"
                className="border-slate-200 focus:border-primary"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-500 text-sm">{formik.errors.email}</p>
              )}
            </div>
            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-slate-700">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.password}
                  className="border-slate-200 focus:border-primary pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-slate-400" />
                  ) : (
                    <Eye className="w-4 h-4 text-slate-400" />
                  )}
                </Button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p className="text-red-500 text-sm">{formik.errors.password}</p>
              )}
            </div>
            {/* Mobile */}
            <div className="space-y-2">
              <Label htmlFor="mobile" className="text-slate-700">
                Mobile
              </Label>
              <Input
                id="mobile"
                type="text"
                name="mobile"
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                value={formik.values.mobile}
                placeholder="Please enter mobile number"
                className="border-slate-200 focus:border-primary"
              />
              {formik.touched.mobile && formik.errors.mobile && (
                <p className="text-red-500 text-sm">{formik.errors.mobile}</p>
              )}
            </div>
            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? "Saving..." : "Register"}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm text-slate-500">
            Have an account ? <Link href="/login">Login</Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
