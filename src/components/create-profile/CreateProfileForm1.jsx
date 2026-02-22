import React, { useRef, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createProfileSchema1 } from '../../schemas/createProfileSchemas';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../ui/form';
import { Input } from '../ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import { Link } from 'react-router-dom';

const CreateProfileForm1 = ({setFormState}) => {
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

  const formRef = useRef(null);
    const form = useForm({
      resolver: zodResolver(createProfileSchema1),
      defaultValues: {
        businessName: "",
        category: "",
        postalCode: "",
        phoneNumber: "",
      },
    });

    const onSubmit = async (values) => {
       
localStorage.setItem("businessName", values.businessName);
localStorage.setItem("category", values.category);
localStorage.setItem("postalCode", values.postalCode);
localStorage.setItem("phoneNumber", values.phoneNumber);

        setFormState(2)
    }

    const handleButtonClick = () => {
      if (formRef.current) {
        formRef.current.dispatchEvent(
          new Event("submit", { cancelable: true, bubbles: true })
        );
      }
    };
  return (
    <div className="grid grid-cols-2 gap-16 items-center">
      <div>
        <h2 className="text-5xl mb-2 font-bold uppercase">
          We're in the business of growing yours
        </h2>
        <p className="text-subtext">
          Create your Builder talks profile, and get in front of the 8 million
          homeowners who visit us every year. More eyes on your business means
          more opportunity to connect with your next customer.
        </p>
      </div>

      <div>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="uppercase text-4xl">
              Create your profile
            </CardTitle>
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
                        <Input placeholder="Business Name" {...field} />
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
                            <SelectValue
                              className=""
                              placeholder="Select One"
                            />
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

                <div className="flex items-center gap-2">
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

                <Button
                  type="submit"
                  className="w-[200px] mt-5"
                  // onClick={() => {
                  //   console.log("register");
                  //   handleButtonClick();
                  // }}
                >
                  Register Now !
                </Button>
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

        <div className="mt-5">
          <p className="text-center">
            Already have an account ?{" "}
            <Link className="hover:underline hover:text-primary" to={"/login"}>
              {" "}
              Log in to continue
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CreateProfileForm1
