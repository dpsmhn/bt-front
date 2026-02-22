import React from 'react'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { reviewRequestSchema } from '../../../schemas/reviewRequestSchema'
import { Input } from '../../ui/input'
import { Button } from '../../ui/button'
import axios from "axios";

const ReviewRequestForm = () => {
    const form = useForm({
        resolver : zodResolver(reviewRequestSchema)
    })

    const onSubmit = (values)=>{
        console.log(values);
        const url =
          "https://bt.kryptonfun.in/api/review_request/";
        const formData = new FormData();

        var id = localStorage.getItem("vid");
        alert(id);
        return;
        formData.append("cemail", values.email);
        formData.append("cmobile", values.phone);
        formData.append("project_name", values.project_name);

        const config = {
          headers: {
            "content-type": "multipart/form-data",
          },
        };
        axios.post(url, formData, config).then((response) => {
          //location.reload();
          //return false;
          if (response.data.status == 1) 
            alert("Request SUbmitted");
          //       localStorage.setItem("vid", response.data.id);
        });

    }
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full mt-4 flex flex-col gap-6"
      >
        <div className="flex items-center gap-4 w-full">
          <FormField
            control={form.control}
            name="project_name"
            render={({ field }) => (
              <FormItem className="space-y-1 w-1/2">
                <FormLabel className="text-subtext">Project Name</FormLabel>
                <FormControl>
                  <Input
                    placeholder="eg. Kitchen Backsplash Install"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="space-y-1 w-1/2">
                <FormLabel className="text-subtext">
                  Builder talks Email
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="eg. Kitchen Backsplash Install"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem className="space-y-1 w-1/2">
              <FormLabel className="text-subtext">
                Builder talks Mobile Phone
              </FormLabel>
              <FormControl>
                <Input placeholder="123-456-7890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="border rounded-lg p-2 w-1/2">
          <p className='text-sm opacity-70'>
            At least one contact method is required. Provide both, if possible,
            to increase likelihood of a review.{" "}
          </p>
        </div>

        <Button className='w-[200px]'>Send Request</Button>
      </form>
    </Form>
  );
}

export default ReviewRequestForm
