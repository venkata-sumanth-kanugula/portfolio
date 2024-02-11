import React from "react";
import ServerUtils from "./serverUtils.component";

const SubHeader = () => {
  return (
    <section>
      <div className="bg-white shadow border rounded-xl w-full px-4 py-[5rem] flex justify-center">
        <div className="text-center flex flex-col gap-3 justify-center w-11/12 lg:w-3/4 ">
          <ServerUtils.Title>{"Kanugula Venkata Sumanth"}</ServerUtils.Title>
          <ServerUtils.Subtitle2>{"Front End Developer"}</ServerUtils.Subtitle2>
          <p className="text-center text-primary_gray font-medium text-sm lg:text-lg ">
            {
              "A front end developer or engineer who can build the front end website as well as native mobile applications."
            }
          </p>
        </div>
      </div>
    </section>
  );
};

export default SubHeader;
