import React from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import { useForm } from "react-hook-form";
import { Input } from "../../ui/input";
import { Separator } from "../../ui/separator";
import { Button } from "../../ui/button";
import api from "../../../lib/api";

const EditProfileForm = () => {
  const form = useForm();

  const onSubmit = async (values) => {
    try {
      /* ===============================
         FRONTEND PASSWORD VALIDATION
      =============================== */

      if (values.new_password) {
        if (!values.current_password) {
          alert("Please enter your current password");
          return;
        }

        if (values.new_password.length < 6) {
          alert("New password must be at least 6 characters");
          return;
        }

        if (values.new_password !== values.new_password_confirmation) {
          alert("Passwords do not match");
          return;
        }
      }

      const res = await api.post("/update-profile", {
        first_name: values.first_name,
        last_name: values.last_name,
        mobile: values.phone,

        current_password: values.current_password || null,
        new_password: values.new_password || null,
        new_password_confirmation: values.new_password_confirmation || null,
      });

      if (res.data.status === 1) {
        alert("Profile Updated Successfully");

        localStorage.setItem("first_name", res.data.details.first_name || "");
        localStorage.setItem("last_name", res.data.details.last_name || "");
        localStorage.setItem("mobile", res.data.details.mobile || "");
        localStorage.setItem("email", res.data.details.email || "");

        // Force re-login if password changed
        if (values.new_password) {
          //alert("Password changed. Please login again.");
          localStorage.clear();
          window.location.href = "/login";
          return;
        }

        window.location.reload();
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.error(error.response?.data || error);
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 px-2">
        {/* ===============================
            BASIC INFO
        =============================== */}

        <div className="flex gap-4">
          <FormField
            control={form.control}
            name="first_name"
            defaultValue={localStorage.getItem("first_name")}
            render={({ field }) => (
              <FormItem className="w-1/2">
                <FormLabel>First Name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="last_name"
            defaultValue={localStorage.getItem("last_name")}
            render={({ field }) => (
              <FormItem className="w-1/2">
                <FormLabel>Last Name</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="flex gap-4">
          <FormField
            control={form.control}
            name="phone"
            defaultValue={localStorage.getItem("mobile")}
            render={({ field }) => (
              <FormItem className="w-1/2">
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="email"
            defaultValue={localStorage.getItem("email")}
            render={({ field }) => (
              <FormItem className="w-1/2">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input readOnly {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <Separator />

        {/* ===============================
            CHANGE PASSWORD SECTION
        =============================== */}

        <h3 className="text-lg font-semibold">Change Password</h3>

        <FormField
          control={form.control}
          name="current_password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Current Password</FormLabel>
              <FormControl>
                <Input type="password" {...field} />
              </FormControl>
            </FormItem>
          )}
        />

        <div className="flex gap-4">
          <FormField
            control={form.control}
            name="new_password"
            render={({ field }) => (
              <FormItem className="w-1/2">
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="new_password_confirmation"
            render={({ field }) => (
              <FormItem className="w-1/2">
                <FormLabel>Confirm New Password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full">
          Save Profile
        </Button>
      </form>
    </Form>
  );
};

export default EditProfileForm;
