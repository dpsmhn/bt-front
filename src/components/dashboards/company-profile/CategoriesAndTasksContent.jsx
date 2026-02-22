import React from "react";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";
import { CaretDown } from "@phosphor-icons/react";
import { Menu } from "lucide-react";
import { EllipsisVertical } from "lucide-react";

const CategoriesAndTasksContent = () => {
  return (
    <Card className="px-6">
      <CardHeader className="px-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1.5">
            <h3 className="uppercase font-semibold text-2xl">
              Your Service Areas
            </h3>
            <p className="text-sm opacity-70">
              Your company will be found in searches in the following service
              areas:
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
              Add new Service Area
            </Button>
          </div>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="px-0 mt-6 border rounded-md p-3 items-start">
        <div className="flex items-center justify-between py-1">
          <p>Basement Renovation</p>

          <div className="flex items-center gap-2">
            <p className="text-sm">
              3/3 <span className="opacity-70">tasks enabled</span>
            </p>
            <Button variant={"ghost"} size={"icon"} className="size-6">
              <CaretDown size={20} />
            </Button>
            <Button variant={"ghost"} size={"icon"} className="size-6">
              <EllipsisVertical size={20} />
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
}

export default CategoriesAndTasksContent
