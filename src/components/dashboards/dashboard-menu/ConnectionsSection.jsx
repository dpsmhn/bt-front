import React from 'react'
import { Button } from '../../ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '../../ui/card';
import { ChartContainer, ChartLegend, ChartLegendContent } from '../../ui/chart';
import { Bar, BarChart, XAxis } from "recharts";


const ConnectionsSection = () => {
    const chartData = [
      { month: "January", accepted: 176, declined: 100, unanswered: 140 },
      { month: "February", accepted: 176, declined: 100, unanswered: 140 },
      { month: "March", accepted: 176, declined: 100, unanswered: 140 },
      { month: "April", accepted: 176, declined: 100, unanswered: 140 },
      { month: "May", accepted: 176, declined: 100, unanswered: 140 },
      { month: "June", accepted: 176, declined: 100, unanswered: 140 },
    ];

    const chartConfig = {
      accepted: {
        label: "Accepted",
        color: "#40C057",
      },
      declined: {
        label: "Declined",
        color: "#FF2D4F",
      },
      unanswered: {
        label: "Unanswered",
        color: "#5381EA",
      },
    };
  return (
    <div>
      {/* header */}
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-3">
          <h3 className="text-3xl font-semibold uppercase">
            Connections through builder talks
          </h3>
          <p className="opacity-70 text-sm">
            Here's how Builder talks is connecting you with project-ready
            homeowners in your area.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button className="bg-black hover:bg-[rgba(0,0,0,.9)]">
            Year to Date
          </Button>
          <Button variant={"outline"}>Month to Date</Button>
        </div>
      </div>

      {/* leads and responses card */}
      <Card className="mt-6">
        <CardContent className="grid grid-cols-2 gap-3 mt-6">
          {/* inner card 1 */}

          <Card className="flex flex-col">
            <CardHeader className="text-sm opacity-70">Leads</CardHeader>
            <CardContent className="flex items-center justify-center flex-grow">
              <p className="flex flex-col">
                <span className="text-2xl font-semibold">00</span>
                <span className="text-sm opacity-70">Leads</span>
              </p>
            </CardContent>

            <CardFooter className="grid grid-cols-3 gap-6">
              <div className="flex flex-col">
                <p className="text-2xl">
                  00 <span className="text-sm">(0%)</span>
                </p>
                <p className="text-sm opacity-70">Profile Leads</p>
              </div>
              <p className="opacity-70 text-sm">
                Builder talks Leads Unlock with Upgraded Account
              </p>
              <p className="opacity-70 text-sm">
                Promotion Leads Leads Unlock with Upgraded Account
              </p>
            </CardFooter>
          </Card>

          {/* inner card 2 */}
          <Card>
            <CardHeader className="text-sm opacity-70">
              Lead Responses
            </CardHeader>
            <CardContent className="">
              <ChartContainer
                config={chartConfig}
                className="min-h-[200px] w-full"
              >
                <BarChart accessibilityLayer data={chartData}>
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    tickMargin={10}
                    axisLine={false}
                    tickFormatter={(value) => value.slice(0, 3)}
                  />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar
                    dataKey="accepted"
                    fill="var(--color-accepted)"
                    radius={1}
                  />
                  <Bar
                    dataKey="declined"
                    fill="var(--color-declined)"
                    radius={1}
                  />
                  <Bar
                    dataKey="unanswered"
                    fill="var(--color-unanswered)"
                    radius={1}
                  />
                </BarChart>
              </ChartContainer>
            </CardContent>

            <CardFooter className="grid grid-cols-3 gap-6">
              <div className="flex flex-col">
                <p className="text-2xl">
                  40 <span className="text-sm">(0%)</span>
                </p>
                <p className="text-sm opacity-70">Total Accepted</p>
              </div>
              <div className="flex flex-col">
                <p className="text-2xl">
                  40 <span className="text-sm">(0%)</span>
                </p>
                <p className="text-sm opacity-70">Total Declined</p>
              </div>
              <div className="flex flex-col">
                <p className="text-2xl">
                  40 <span className="text-sm">(0%)</span>
                </p>
                <p className="text-sm opacity-70">Total Unanswered</p>
              </div>
            </CardFooter>
          </Card>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 items-start">
          <h4 className="uppercase font-semibold text-xl">
            Connections Beyond builder talks
          </h4>
          <div className="flex items-center gap-3">
            <Button>Unlock with Upgraded Account</Button>
            <p className="text-sm opacity-70">
              Unlock the capacity of generating more connections through
              increased traffic on your phone, website and social media
              platforms with Builder talks.
            </p>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}

export default ConnectionsSection
