import React, { useRef, useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from '../../ui/card'
import { Button } from '../../ui/button'
import { Separator } from '../../ui/separator';
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '../../ui/form'
import { useForm } from 'react-hook-form';
import { listingInfoSchema } from '../../../schemas/listingInfoSchema';
import {zodResolver} from '@hookform/resolvers/zod';
import { Input } from '../../ui/input';
import { Textarea } from '../../ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../ui/select";

const ListingInfoTabContent = () => {

    const form = useForm({
        resolver : zodResolver(listingInfoSchema)
    })

    const onSubmit = (data)=>{
        console.log(data)
    }

  const currentYear = new Date().getFullYear();
  const startYear = 1980;
  const years = Array.from(
    { length: currentYear  - startYear + 1 },
    (_, i) => startYear + i
  );

  const [selectedYear, setSelectedYear] = useState("");
    return (
      <Card className="px-6">
        <CardHeader className="px-0">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-1.5">
              <h3 className="uppercase font-semibold text-2xl">
                Your Listing Information
              </h3>
              <p className="text-sm opacity-70">
                This information will appear in your comapny listing
              </p>
            </div>

            <div className="flex items-center gap-3">
              <Button
                variant={"outline"}
                className="border-green-500 text-green-500 hover:text-green-500"
              >
                View my listing
              </Button>
              <Button className="bg-green-500 hover:bg-green-600">
                Save Changes
              </Button>
            </div>
          </div>
        </CardHeader>
        <Separator />
        <CardContent className="px-0 mt-6">
          <div className="flex flex-col gap-1 pb-4">
            <h3 className="uppercase font-semibold text-2xl">Company Info</h3>
            <p className="opacity-70 text-sm">Company Name</p>
            <h3 className="uppercase font-semibold text-2xl">
              {localStorage.getItem("company_name")}
            </h3>
          </div>
          <Separator />
          <Form {...form}>
            <form
              action=""
              className="pt-4 space-y-4"
              onSubmit={form.handleSubmit(onSubmit)}
            >
              <FormField
                control={form.control}
                name="mobile"
                defaultValue={localStorage.getItem("mobile")}
                render={({ field }) => (
                  <FormItem className="space-y-1">
                    <FormLabel className="text-subtext">
                      Company Phone Number
                    </FormLabel>
                    <FormControl>
                      <Input placeholder="6473254886" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex flex-col gap-2">
                <h3 className="uppercase text-2xl font-semibold">
                  Listing Details
                </h3>
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Profile Description
                      </FormLabel>
                      <FormControl>
                        <Textarea name="description" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Products</FormLabel>
                      <FormControl>
                        <Textarea name="products" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Services:</FormLabel>
                      <FormControl>
                        <Textarea name="services" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Brands:</FormLabel>
                      <FormControl>
                        <Textarea name="brands" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Styles:</FormLabel>
                      <FormControl>
                        <Textarea name="styles" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Specialities:
                      </FormLabel>
                      <FormControl>
                        <Textarea name="specialities" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Website:</FormLabel>
                      <FormControl>
                        <Textarea name="website" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Years Established:
                      </FormLabel>
                      <FormControl>
                        <Select
                          name="established_year"
                          onValueChange={field.onChange}
                          defaultValue="2025"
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
                            {years.map((year) => {
                              return (
                                <SelectItem
                                  key={{ year }}
                                  value={year.toString()}
                                >
                                  {year}
                                </SelectItem>
                              );
                            })}
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        No of Employees:
                      </FormLabel>
                      <FormControl>
                        <Select
                          name="no_of_employees"
                          onValueChange={field.onChange}
                          defaultValue="1-10"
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
                            <SelectItem value="1-10" selected="selected">
                              1-10
                            </SelectItem>
                            <SelectItem value="10-20">10-20</SelectItem>
                            <SelectItem value="20-50">20-50</SelectItem>
                            <SelectItem value="50-100">50-100</SelectItem>
                            <SelectItem value="100+">100+</SelectItem>
                          </SelectContent>
                        </Select>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Payment Method:
                      </FormLabel>
                      <FormControl>
                        <Textarea name="payment_method" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Licences:</FormLabel>
                      <FormControl>
                        <Textarea name="licenses" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Memberships:
                      </FormLabel>
                      <FormControl>
                        <Textarea name="memberships" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Liability Insurance:
                      </FormLabel>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="liability_insurance"
                            value="Yes"
                          />
                          Yes
                        </label>
                      </FormControl>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="liability_insurance"
                            value="No"
                          />
                          No
                        </label>
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Diploma:</FormLabel>
                      <FormControl>
                        <Textarea name="diploma" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Workers Compensation:
                      </FormLabel>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="workers_compensation"
                            value="Yes"
                          />
                          Yes
                        </label>
                      </FormControl>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="workers_compensation"
                            value="No"
                          />
                          No
                        </label>
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Project Minimum:
                      </FormLabel>
                      <FormControl>
                        <Textarea name="project_minimum" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">Bonded:</FormLabel>

                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            
                            name="bonded"
                            value="Yes"
                          />
                          Yes
                        </label>
                      </FormControl>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="bonded"
                            value="No"
                          />
                          No
                        </label>
                      </FormControl>

                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Written Contract:
                      </FormLabel>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="written_contract"
                            value="Yes"
                          />
                          Yes
                        </label>
                      </FormControl>
                      <FormControl>
                        <label className="ml-5">
                          <input
                            className="mr-3 mt-2"
                            type="radio"
                            name="written_contract"
                            value="No"
                          />
                          No
                        </label>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col gap-1">
                <FormField
                  control={form.control}
                  name="mobile"
                  render={({ field }) => (
                    <FormItem className="space-y-1">
                      <FormLabel className="text-subtext">
                        Warranty Terms:
                      </FormLabel>
                      <FormControl>
                        <Textarea name="warranty_terms" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    );
}


export default ListingInfoTabContent
