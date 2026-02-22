import React, { useRef, useEffect, useState } from "react";
import CustomizeProfile from '../../assets/icons/create-profile/customize_profile.png'
import axios from "axios";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { createProfileSchema2 } from '../../schemas/createProfileSchemas';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Input } from "../ui/input";
import { Button } from '../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Eye, EyeOff } from 'lucide-react';
import { Checkbox } from '../ui/checkbox';

const CreateProfileForm2 = ({setFormState}) => {
const businessName = localStorage.getItem("businessName");
const [popularCategories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("https://bt.kryptonfun.in/api/subcategories/")
      .then((response) => response.json())
      .then((json) => setCategories(json))
      .finally(() => {
        
        setLoading(false);
      });
  }, []);


  const [isShowPass, setIsShowPass] = useState(false);
  const sideItems = [
    {
      title: "Customize your profile",
      icon: CustomizeProfile,
    },
    {
      title: "Request 1 from your customers",
      icon: CustomizeProfile,
    },
    {
      title: "Receive leads from Builder talks",
      icon: CustomizeProfile,
    },
  ];

  const form = useForm({
    resolver: zodResolver(createProfileSchema2),
    defaultValues: {
      businessName: localStorage.getItem("businessName"),
      category: localStorage.getItem("category"),
      postalCode: localStorage.getItem("postalCode"),
      phoneNumber: localStorage.getItem("phoneNumber"),
      firstName: localStorage.getItem("firstName"),
      lastName: localStorage.getItem("lastName"),
      email: localStorage.getItem("email"),
      password: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (values) => {
    try {
      console.log(values);

      const url = "https://bt.kryptonfun.in/api/savevendors/";
      const formData = new FormData();

      formData.append("id", "");
      formData.append("name", values.firstName);
      formData.append("lastName", values.lastName);
      formData.append("email", values.email);
      formData.append("businessName", values.businessName);
      formData.append("category", values.category);
      formData.append("postalCode", values.postalCode);
      formData.append("phoneNumber", values.phoneNumber);
      formData.append("password", values.password);

      const response = await axios.post(url, formData, {
        headers: {
          "content-type": "multipart/form-data",
        },
      });

      // 🔎 Check API status
      if (response.data.status === 1) {
        // Save only if success
        localStorage.setItem("firstName", values.firstName);
        localStorage.setItem("lastName", values.lastName);
        localStorage.setItem("email", values.email);
        localStorage.setItem("vid", response.data.id);

        setFormState(3); // ✅ move only on success
      } else {
        alert(response.data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);

      if (error.response && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert("Server error. Please try again.");
      }
    }
  };

  return (
    <div className="flex items-start justify-between">
      <div className="flex flex-col gap-6">
        {sideItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border rounded p-4 max-w-[250px]"
          >
            <img src={item.icon} alt={item.title} className="size-10" />
            <p>{item.title}</p>
          </div>
        ))}
      </div>

      <Card className="w-1/2">
        <CardHeader className="pb-3">
          <CardTitle className="uppercase text-4xl">Basic Info</CardTitle>
          {/* <CardDescription>Professional/Company Name</CardDescription> */}
        </CardHeader>
        <CardContent className="">
          <Form {...form}>
            <form
              action=""
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex flex-col gap-2"
            >
              <FormField
                control={form.control}
                name="businessName"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-subtext">
                      Professional/Company Name
                    </FormLabel>
                    <FormControl>
                      <Input  placeholder="Business Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-subtext">Category</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue className="" placeholder="Select One" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {popularCategories.map((category, index) => {
                                                    return (
                                                      <SelectItem
                                                        key={index}
                                                        value={category.id.toString()}
                                                      >
                                                        {category.name}
                                                      </SelectItem>
                                                    );
                                                  })}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex items-center gap-2 pb-5">
                <FormField
                  control={form.control}
                  name="postalCode"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Postal Code
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="A1B2C3" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem> 
                  )}
                />
                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Phone Number
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="1234567890" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="pt-5 border-t">
                <h2 className="text-4xl font-bold uppercase">Account Info</h2>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 mt-5">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel className="text-subtext">
                            First Name
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem className="space-y-1">
                          <FormLabel className="text-subtext">
                            Last Name
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-subtext">Email</FormLabel>
                        <FormControl>
                          <Input placeholder="" type="email" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem className="space-y-1">
                        <FormLabel className="text-subtext">Password</FormLabel>
                        <FormControl>
                          <div className="flex items-center gap-2 border rounded-lg focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-black">
                            <Input
                              type={isShowPass ? "text" : "password"}
                              placeholder=""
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
<h6></h6>                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="acceptTerms"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-2 space-y-0 mt-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="opacity-70">
                            I have read and accept the Builder talks Terms of
                            Use.
                          </FormLabel>
                        </div>
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <div className="flex mt-5 items-center justify-between">
                <Button
                  type="submit"
                  className="px-10 w-fit"
                  onClick={() => {
                    handleButtonClick();
                  }}
                  Next
                >
                </Button>
                <Button
                  type="button"
                  className="px-10 w-fit"
                  onClick={() => {
                    setFormState(1);
                  }}
                  variant={"outline"}
                >
                  Back
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
        {/* <CardFooter>
          <Button
            type="submit"
            className="w-[200px]"
            onClick={() => {
              console.log("register");
              handleButtonClick();
            }}
          >
            Register Now
          </Button>
        </CardFooter> */}
      </Card>
    </div>
  );
}

export default CreateProfileForm2
