import React from "react";
import { useForm } from "react-hook-form";
import { createProfileSchema3 } from "../../schemas/createProfileSchemas";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { Button } from "../ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Plus, PlusIcon } from "lucide-react";
import axios from "axios";

const CreateProfileForm3 = ({ setFormState }) => {
  const form = useForm({
    resolver: zodResolver(createProfileSchema3),
    defaultValues: {
      businessDescription: "",
      website: "",
    },
  });

  const onSubmit = async (values) => {
    console.log(values);
     const url = "https://bt.kryptonfun.in/api/savedetails/";
     const formData = new FormData();

     var id = localStorage.getItem("vid");
     formData.append("id", id);
     formData.append("businessDescription", values.businessDescription);
     formData.append("website", values.website);
     

     const config = {
       headers: {
         "content-type": "multipart/form-data",
       },
     };
     axios.post(url, formData, config).then((response) => {
       //location.reload();
       //return false;
       if(response.data.status==1)
        alert("Vendor Added");
//       localStorage.setItem("vid", response.data.id);
     });
  };
  return (
    <div className="">
      <h2 className="font-bold uppercase text-4xl">
        Additional Business info (Optional)
      </h2>
      <div className="mt-5 flex flex-col gap-5">
        <Form {...form}>
          <form
            action=""
            onSubmit={form.handleSubmit(onSubmit)}
            className="flex flex-col gap-10"
          >
            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Website Address</FormLabel>
                  <FormControl>
                    <Input placeholder="https://" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="businessDescription"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Business Description</FormLabel>
                  <FormControl>
                    <Textarea
                      rows={5}
                      placeholder="Your history, products and services"
                      {...field}
                      className="resize-none"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* <div className="flex flex-col gap-2">
              <h3 className="uppercase font-semibold text-2xl">
                Upload your Logo
              </h3>
              <div className="bg-slate-100 rounded w-fit">
                <Plus
                  strokeWidth={"1px"}
                  size={100}
                  className="text-slate-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="uppercase font-semibold text-2xl">
                Upload your profile cover image
              </h3>
              <div className="bg-slate-100 rounded w-fit">
                <Plus
                  strokeWidth={"1px"}
                  size={100}
                  className="text-slate-500"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="uppercase font-semibold text-2xl">
                Create a gallery
              </h3>
              <div className="bg-slate-100 rounded w-fit">
                <Plus
                  strokeWidth={"1px"}
                  size={100}
                  className="text-slate-500"
                />
              </div>
            </div> */}

            <div className="flex items-center justify-between">
              <Button
                type="submit"
                className="px-10"
                 onClick={() => {
                   console.log("register");
                   handleButtonClick();
                 }}
              >
                Submit
              </Button>

              {/* <Button
                type="button"
                className="px-10"
                variant={"outline"}
                onClick={() => {
                  setFormState(2);
                }}
              >
                Back
              </Button> */}
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default CreateProfileForm3;
