import React from "react";
import userPhoto from "../assets/user.jpg";

export default function ShowComponent({comments}) {

  return (
    <>
      <div className="dark:bg-dark1 bg-light1 mt-3 py-2 border-b pb-4 border-b-dark1 dark:border-b-light1">
        <div className="flex items-center py-3 gap-3">
          <img
            className="mx-4 w-10 h-10 object-cover rounded-full hidden sm:block"
src={comments.commentCreator.photo || userPhoto}
            alt=""
          />
          <div className="flex flex-col">
            <p className="text-dark1 dark:text-light1 font-bold">
              {comments.commentCreator.name}
            </p>
            <span className="font-light text-dark1 dark:text-light1">
              {new Date(comments.createdAt).toLocaleDateString("en-US", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </span>
          </div>
        </div>
        <p className="ps-18  text-dark1 dark:text-light1">{comments.content}</p>
      </div>
    </>
  );
}



