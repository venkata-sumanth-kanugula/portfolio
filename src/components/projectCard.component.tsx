import Image from "next/image";
import React from "react";
import ServerUtils from "./serverUtils.component";

const ProjectCard: React.FC<{ index: number }> = (props) => {
  return (
    <div className="w-full">
      <div
        className={`flex ${
          props.index % 2 ? "sm:flex-row-reverse" : "sm:flex-row"
        } flex-col gap-1 w-full`}
      >
        <div className="w-full sm:w-2/5">
          <Image
            src={"https://dummyimage.com/360X360/f2fff3/73c676"}
            width={360}
            height={360}
            alt="dummy image"
            objectFit={"cover"}
            className="rounded-xl"
          />
        </div>
        2
        <div className="flex flex-col items-start gap-4 w-full sm:w-3/5">
          <div className="text-left">
            <h6 className="text-white font-orbitron font-bold tracking-wide text-2xl">
              {`OrangeShark - ${props.index + 1}`}
            </h6>
            <p className="pt-1 text-lg text-primary_gray ">
              {
                "Designed various pages using MUI and integrated REST APIS throughout the application. Designed various pages using MUI and integrated REST APIS throughout the application. Designed various pages using MUI and integrated REST APIS throughout the application. Designed various pages using MUI and integrated REST APIS throughout the application "
              }
            </p>
          </div>
          <ServerUtils.ViewProjectButton href="/" />
        </div>
      </div>
    </div>
  );
  //   return (
  //     <div className="border rounded-xl shadow-xl w-full">
  //       <div className="">
  //         <Image
  //           src={"https://dummyimage.com/640X480/f2fff3/73c676"}
  //           width={640}
  //           height={480}
  //           alt="dummy image"
  //           objectFit={"cover"}
  //           className="rounded-t-xl rounded-b-none"
  //         />
  //       </div>
  //       <div className="px-4 py-3 flex flex-col gap-6">
  //         <div>
  //           <h6 className="text-primary_green font-orbitron font-extrabold tracking-wide text-lg">
  //             {"OrangeShark"}
  //           </h6>
  //           <p className="mt-1 text-[12px] text-primary_gray ">
  //             {
  //               "Designed various pages using MUI and integrated REST APIS throughout the application "
  //             }
  //           </p>
  //         </div>
  //         <ServerUtils.ViewProjectButton href="/" />
  //       </div>
  //     </div>
  //   );
};

export default ProjectCard;
