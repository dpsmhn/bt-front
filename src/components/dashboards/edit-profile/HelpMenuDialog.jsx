import React from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../ui/dialog";
import { Separator } from '../../ui/separator';

const HelpMenuDialog = ({dialogOpen,setDialogOpen}) => {
  return (
    <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
      <DialogContent>
        <div className="flex items-center justify-center flex-col">
          <DialogHeader>
            <DialogTitle className="text-center uppercase text-3xl font-semibold">
              Help
            </DialogTitle>
            <DialogDescription>
              Our Customers success team is here to help you
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-0.5 text-center mt-5">
            <h3 className="text-center uppercase text-3xl font-semibold">
              Contact Us
            </h3>
            <p className="text-sm opacity-70">1 800-701-9265</p>
            <p className="text-sm opacity-70">prohelp@homestars.com</p>
          </div>

          <Separator className="my-6 bg-black" />
          <div className="space-y-3 text-center mt-5">
            <h3 className="text-center uppercase text-3xl font-semibold">
              Helpful Links
            </h3>
            <ul className='list-disc space-y-1.5'>
                <li>See Live Listing</li>
                <li>See Live Listing</li>
                <li>See Live Listing</li>
                <li>See Live Listing</li>
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default HelpMenuDialog
