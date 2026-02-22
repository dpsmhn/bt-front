import React, { useEffect, useRef, useState } from 'react'
import SearchProjectHeader from '../components/search-project/SearchProjectHeader'
import { Button } from '../components/ui/button';
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Input } from '../components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { requestProSchema } from '../schemas/requestaProSchema';
import { Building, HouseLine } from '@phosphor-icons/react';
import { useLocation, useNavigate } from 'react-router-dom';
import tasksList from '../data/tasksList';
import { toast } from 'sonner';
import { Progress } from '../components/ui/progress';
import axios from "axios";

const SearchProjects = () => {
  const [selectedHouseType, setSelectedHouseType] = useState(null);
  const [hoveredHouseType, setHoveredHouseType] = useState(null);
  const [isStartProjectShown, setIsStartProjectShown] = useState(false);
  const [isProjectDetailsShown, setIsProjectDetailsShown] = useState(false);
  const [isProjectScopeShown, setIsProjectScopeShown] = useState(false);
  const [isContactDetailsShown, setIsContactDetailsShown] = useState(false);

  const [selectedStartProjectTime, setSelectedStartProjectTime] =
    useState(null);
  const [projectDetails, setProjectDetails] = useState("");
  const [selectedTask, setSelectedTask] = useState(null);

  const [categoryId, setCategoryId] = useState(null);
  const [categoryName, setCategoryName] = useState(null);
  const [postalCode, setPostalCode] = useState(null);

  const startProjectRef = useRef(null);
  const projectDetailsRef = useRef(null);
  const projectScopeRef = useRef(null);
  const contactDetailsRef = useRef(null);
 
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedHouseTypeCompleted,setSelectedHouseTypeCompleted] = useState(false)
  const [startProjectCompleted,setStartProjectCompleted] = useState(false)
  const [projectDetailsCompleted,setProjectDetailsCompleted] = useState(false)
  const [projectScopeCompleted,setProjectScopeCompleted] = useState(false)

  const location = useLocation();

  const [progress,setProgress] = useState(0)
  const navigate = useNavigate()
 
  const getQueryParams = (query) => {
    return new URLSearchParams(query);
  };

  const form = useForm({
    resolver: zodResolver(requestProSchema),
  });

  const startProjectOptions = [
    {
      id: 1,
      title: "It's an emergency",
      value: "emergency",
    },
    {
      id: 2,
      title: "Within a week",
      value: "1week",
    },
    {
      id: 3,
      title: "Within 2 weeks",
      value: "2weeks",
    },
    {
      id: 4,
      title: "Within a month",
      value: "1month",
    },
    {
      id: 5,
      title: "Time is flexible",
      value: "flexible",
    },
  ];

  const onSubmit = async (values) => {
    try {
      const url = "https://bt.kryptonfun.in/api/savequote";

      const formData = new FormData();

      formData.append("projectDetails", projectDetails);
      formData.append("selectedTask", selectedTask);
      formData.append("selectedStartProjectTime", selectedStartProjectTime);
      formData.append("categoryId", categoryId);
      formData.append("postalCode", postalCode);
      formData.append("address", values.address);
      formData.append("email", values.email);
      formData.append("name", values.name);
      formData.append("phone", values.phone);

      const response = await axios.post(url, formData, {
        headers: {
          "content-type": "multipart/form-data",
        },
      });

      if (response.data.status === 0) {
        toast.error(response.data.message);
        return;
      }

      // ✅ Auto Login
     localStorage.setItem("session", response.data.session);
     localStorage.setItem("role", response.data.role);
     localStorage.setItem("first_name", response.data.first_name);
     localStorage.setItem("last_name", response.data.last_name);
     localStorage.setItem("company_name", response.data.company_name);
     localStorage.setItem("email", response.data.details.email);

      toast.success(response.data.message);

      // ✅ Navigate AFTER login success
      window.location.href = "/dashboards";
    } catch (error) {
      console.error(error);

      if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  };


  const handleNextClick = (ref) => {
    ref.current.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  useEffect(() => {
    const queryParams = getQueryParams(location.search);
    const categoryId = queryParams.get("category_id");
    const categoryName = queryParams.get("category_name");
    const postalCode = queryParams.get("postalCode");

    console.log(categoryId, categoryName, postalCode);

    setCategoryId(categoryId);
    setCategoryName(categoryName);
    setPostalCode(postalCode);
  }, [location.search]);

  const filteredTasks = tasksList[categoryId]?.filter((task) =>
    task.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Inside the component
  useEffect(() => {
    if (isStartProjectShown) {
      startProjectRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [isStartProjectShown]);

  useEffect(() => {
    if (isProjectDetailsShown) {
      projectDetailsRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [isProjectDetailsShown]);

  useEffect(() => {
    if (isProjectScopeShown) {
      projectScopeRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [isProjectScopeShown]);

  useEffect(() => {
    if (isContactDetailsShown) {
      contactDetailsRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [isContactDetailsShown]);

  const handleUpdateProgress = ()=>{
    setProgress(prev=>prev+20)
  }

  return (
    <>
      <div className="mt-20 py-8">
        <SearchProjectHeader />

        <div className="h-[100dvh] flex flex-col gap-3 justify-center items-center bg-gray-50">
          <div className=" w-[600px] flex flex-col gap-3 items-center justify-center">
            <h3 className="text-primary w-full text-start text-4xl font-bold">
              What type of home do you live in ?
            </h3>
            <div className="bg-white px-8 py-6 flex items-center justify-between gap-8 w-full">
              <div
                className={`flex flex-col gap-2 items-center justify-center hover:cursor-pointer`}
                onClick={() => setSelectedHouseType("detached")}
                onMouseEnter={() => setHoveredHouseType("detached")}
                onMouseLeave={() => setHoveredHouseType(null)}
              >
                <div
                  className={`rounded-full size-40 ${
                    (selectedHouseType === "detached" ||
                      hoveredHouseType === "detached") &&
                    "border-primary"
                  } border-[5px] flex items-center justify-center`}
                >
                  <HouseLine
                    className={`${
                      selectedHouseType === "detached" ||
                      hoveredHouseType === "detached"
                        ? "text-primary"
                        : "text-gray-400 "
                    }`}
                    size={60}
                  />
                </div>
                <p>Detached / Semi-Detached Home</p>
              </div>
              <div
                className="flex flex-col gap-2 items-center justify-center hover:cursor-pointer"
                onClick={() => {
                  setSelectedHouseType("condo");
                  // handleNextClick(startProjectRef);
                }}
                onMouseEnter={() => setHoveredHouseType("condo")}
                onMouseLeave={() => setHoveredHouseType(null)}
              >
                <div
                  className={`rounded-full size-40 ${
                    (selectedHouseType === "condo" ||
                      hoveredHouseType === "condo") &&
                    "border-primary"
                  } border-[5px] flex items-center justify-center`}
                >
                  <Building
                    className={`${
                      selectedHouseType === "condo" ||
                      hoveredHouseType === "condo"
                        ? "text-primary"
                        : "text-gray-400 "
                    }`}
                    size={60}
                  />
                </div>
                <p>Condo / Townhouse</p>
              </div>
            </div>
            <Button
              className="w-full"
              disabled={!selectedHouseType}
              onClick={() => {
                setIsStartProjectShown(true);
                if(!selectedHouseTypeCompleted){
                  handleUpdateProgress()
                }
                setSelectedHouseTypeCompleted(true);
              }}
            >
              Next
            </Button>
          </div>
        </div>

        {isStartProjectShown && (
          <div
            ref={startProjectRef}
            className="h-[100dvh] flex flex-col gap-3 justify-center items-center bg-gray-50"
          >
            <div className=" w-[600px] flex flex-col gap-3 items-center justify-center">
              <h3 className="text-primary text-4xl font-bold text-start w-full">
                When do you want to start this project ?
              </h3>
              <div className="bg-white w-full divide-y">
                <RadioGroup
                  defaultValue=""
                  value={selectedStartProjectTime}
                  onValueChange={setSelectedStartProjectTime}
                  className="divide-y py-2"
                >
                  {startProjectOptions.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="flex items-center space-x-2 px-6 py-3"
                      >
                        <RadioGroupItem value={item.value} id={item.id} />
                        <Label htmlFor={item.id}>{item.title}</Label>
                      </div>
                    );
                  })}
                </RadioGroup>
              </div>
              <Button
                className="w-full"
                disabled={!selectedStartProjectTime}
                onClick={() => {
                  setIsProjectDetailsShown(true);
                  if(!startProjectCompleted){
                    handleUpdateProgress()
                  }

                  setStartProjectCompleted(true)
                }}
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {isProjectDetailsShown && (
          <div
            className="h-[100dvh] flex flex-col gap-3 justify-center items-center bg-gray-50"
            ref={projectDetailsRef}
          >
            <div className=" w-[600px] flex flex-col gap-3 items-center justify-center">
              <h3 className="text-primary text-4xl font-bold text-start w-full">
                Provide some details about your project
              </h3>
              <div className=" w-full flex flex-col gap-2">
                <p className="text-sm opacity-70">This step is optional</p>
                <Textarea
                  rows={5}
                  className="bg-white resize-none"
                  placeholder="Let the pros know about your project scope"
                  value={projectDetails}
                  onChange={(e) => setProjectDetails(e.target.value)}
                />
              </div>
              <Button
                className="w-full"
                onClick={() => {
                  setIsContactDetailsShown(true);
                  if(!projectDetailsCompleted){
                    handleUpdateProgress()
                  }

                  setProjectDetailsCompleted(true)
                   setProjectScopeCompleted(true);
                }}
              >
                Next
              </Button>
            </div>
          </div>
        )}

        {/* {isProjectScopeShown && (
          <div
            className="h-[100dvh] flex flex-col gap-3 justify-center items-center bg-gray-50"
            ref={projectScopeRef}
          >
            <div className=" w-[600px] flex flex-col gap-3 items-center justify-center">
              <h3 className="text-primary text-4xl font-bold text-start w-full">
                What do you need done?
              </h3>

              <div className=" w-full flex flex-col gap-2">
                <p className="text-sm opacity-70">
                  Choose a task that best describes the work you need done on
                  your home
                </p>
                <div className="bg-white">
                  <div className="p-3">
                    <Input
                      type="text"
                      placeholder="Search for a task"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <p className="font-semibold text-sm px-4">{categoryName}</p>
                  <div className="divide-y max-h-[400px] overflow-y-auto">
                    <RadioGroup
                      defaultValue=""
                      value={selectedTask}
                      onValueChange={setSelectedTask}
                      className="divide-y py-2"
                    >
                      {filteredTasks?.length === 0 ? (
                        <p className="opacity-70 text-center text-sm italic py-4">
                          No tasks found
                        </p>
                      ) : (
                        filteredTasks?.map((item, index) => {
                          return (
                            <div
                              key={index}
                              className="flex items-center space-x-2 px-6 py-3"
                            >
                              <RadioGroupItem
                                value={item.value}
                                id={item.value}
                              />
                              <Label htmlFor={item.value}>{item.title}</Label>
                            </div>
                          );
                        })
                      )}
                    </RadioGroup>
                  </div>
                </div>
              </div>
              <Button
                className="w-full"
                disabled={!selectedTask}
                onClick={() => {
                  setIsContactDetailsShown(true);
                  if(!projectScopeCompleted){
                    handleUpdateProgress()
                  }
                  setProjectScopeCompleted(true)
                }}
              >
                Next
              </Button>
            </div>
          </div>
        )} */}

        {isContactDetailsShown && (
          <div
            className="pb-10 flex flex-col gap-3 justify-center items-center bg-gray-50"
            ref={contactDetailsRef}
          >
            <div className=" w-[600px] flex flex-col gap-3 items-center justify-center">
              <h3 className="text-primary text-4xl font-bold text-start w-full">
                Lastly, enter your contact details. We’ll send your request to
                up to 5 pros.
              </h3>
              <div className=" w-full  ">
                <Form {...form}>
                  <form
                    action=""
                    className="flex flex-col gap-5"
                    onSubmit={form.handleSubmit(onSubmit)}
                  >
                    <div className="bg-white p-6 flex flex-col gap-4">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel className="text-subtext">Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Your Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel className="text-subtext">
                              Email Address
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Your Email" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel className="text-subtext">
                              Street Address
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Street Address" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />

                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem className="space-y-1">
                            <FormLabel className="text-subtext">
                              Phone
                            </FormLabel>
                            <FormControl>
                              <Input placeholder="Your Phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <Button className="w-full">Submit</Button>
                  </form>
                </Form>
              </div>
            </div>
          </div>
        )}
      </div> 

      <div className='fixed top-0 w-full'>

        <Progress value={progress} className='bg-white rounded-none h-[4px]'/>
      </div>
    </>
  );
}

export default SearchProjects
