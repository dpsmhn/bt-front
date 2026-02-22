import React, { useRef, useEffect, useState } from "react";
import loginBackground from '../assets/login/background.png'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from '../schemas/loginSchema';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../components/ui/form";
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Eye, EyeClosed, EyeOff } from 'lucide-react';
import GoogleLogo from '../assets/login/google_logo.png'
import { Checkbox } from '../components/ui/checkbox';
import axios from "axios";
import { toast } from "sonner";

const LoginPage = () => {
    const [isShowPass,setIsShowPass] = useState(false)
    const form = useForm({
        resolver: zodResolver(loginSchema),
        defaultValues:{
            email: "",
            password:"",
            remember: false,
        }
    })

     const onSubmit = async (values) => {
       try {
         const url = "https://bt.kryptonfun.in/api/login";

         const formData = new FormData();
         formData.append("email", values.email);
         formData.append("password", values.password);

         const response = await axios.post(url, formData, {
           headers: {
             "content-type": "multipart/form-data",
           },
         });

         if (response.data.status === 0) {
           toast.error(response.data.message);
           return;
         }

         // ✅ Store session + role
         localStorage.setItem("session", response.data.session);
         localStorage.setItem("role", response.data.role);
         localStorage.setItem("first_name", response.data.first_name);
         localStorage.setItem("last_name", response.data.last_name);
         localStorage.setItem("company_name", response.data.company_name);
         localStorage.setItem("user_id", response.data.details.id);

         // Make sure backend returns phone_number (not mobile)
         localStorage.setItem("mobile", response.data.details["mobile"]);

         localStorage.setItem("email", response.data.details["email"]);

         localStorage.setItem(
           "postal_code",
           response.data.details["postal_code"],
         );

         toast.success(response.data.message);

         // ✅ Role-based redirect
         if (response.data.role === "vendor") {
           window.location.href = "dashboards";
         } else if (response.data.role === "customer") {
           window.location.href = "dashboards";
         } else {
           window.location.href = "/admin/dashboard";
         }
       } catch (error) {
         if (error.response && error.response.data?.message) {
           toast.error(error.response.data.message);
         } else {
           toast.error("Server error. Please try again.");
         }
       }
     };

  return (
    <div className="min-h-[100vh] rounded pt-32 pb-16 flex items-center justify-center">
      <div className="box-shadow w-[65%] rounded grid grid-cols-2 gap-4">
        <img src={loginBackground} alt="" className="object-cover rounded-l h-full" />

        <div className="flex flex-col items-center justify-center px-10 py-20">
          <h3 className="text-5xl font-bold uppercase text-start w-full mb-4">
            Welcome Back
          </h3>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full  flex flex-col"
            >
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem className="mb-0 space-y-1">
                    <FormLabel className="">Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your email"
                        className="focus-visible:ring-primary rounded-lg text-sm h-auto py-3"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="relative w-full">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="mt-4 space-y-1">
                      <FormLabel>Password</FormLabel>
                      <FormControl>
                        <div className="flex items-center gap-2 border rounded-lg focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                          <Input
                            type={isShowPass ? "text" : "password"}
                            placeholder="Enter your password"
                            className="focus-visible:ring-0 focus:outline-none focus-visible:ring-offset-0 border-none h-auto py-3"
                            {...field}
                          />
                          <button
                            className="mr-3"
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsShowPass((prev) => !prev);
                            }}
                          >
                            {isShowPass ? (
                              <EyeOff size={16} className="opacity-60" />
                            ) : (
                              <Eye size={16} className="opacity-60" />
                            )}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex items-center justify-between text-sm mt-4 w-full">
                  <FormField
                    control={form.control}
                    name="remember"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-2 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className='opacity-70'>
                            Remember Me
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                  <p className="opacity-70">Forgot Password</p>
                </div>
              </div>
              <div className="w-full mt-16 flex flex-col gap-2 items-center justify-center">
                <Button type="submit" className="w-full py-6 text-md">
                  Log In
                </Button>
                <p className="text-sm">Or</p>
                <Button
                  type="button"
                  className="w-full py-6 text-md"
                  variant={"outline"}
                >
                  <img src={GoogleLogo} alt="google logo" className="size-5" />
                  Sign in with Google
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
}

export default LoginPage

