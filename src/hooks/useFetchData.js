import { useEffect, useState } from "react";
import { fetchdata } from "../helpers/fetchData";

export const useFetchData = (endPoint) => {
  const [data, setData] = useState([]); //Hook
  const [isLoading, setIsLoading] = useState(true); //Hook

  const getData = async () => {
    const { data, isLoading } =await fetchdata(endPoint);
    setData(data);
    setIsLoading(isLoading) 
  };


  useEffect(() => {
    getData();
   }, [endPoint]);
  return {
    data,
    isLoading,
  };
};
