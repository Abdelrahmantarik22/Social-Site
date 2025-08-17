import { useState } from "react";
import { deletPost } from "../APIs/deletPost";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import updatePost from "../APIs/updatePost";

export default function PostSetting({ sett }) {
  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationKey: ["delet"],
    mutationFn: deletPost,
    onSuccess: () => {
      queryClient.invalidateQueries(["post"]);
    },
  });
  const update = useMutation({
    mutationKey: ["update"],
    mutationFn: updatePost,
    onSuccess: () => {
      queryClient.invalidateQueries(["post"]);
      setEdit(false);
    },
  });
  const { post } = sett;
  const [Edit, setEdit] = useState(false);
  const [img, setImg] = useState("");
  const [body, setBody] = useState("");

  function delet(id) {
    mutate(id);
  }

  function handleUpdateData(e) {
    e.preventDefault();
    const formData = new FormData();
    if (body) {
      formData.append("body", body);
    }
    if (img) {
      formData.append("image", img);
    }
    update.mutate({ id: post._id, formData });
    clr();
    setEdit(false);
  }
  function handleChange(e) {
    const file = e.target.files[0];
    if (file) {
      setImg(file);
    }
  }
  function clr() {
    setBody("");
    setImg("");
  }

  return (
    <div
      className="  flex gap-3 justify-center  p-4"
      onClick={(e) => e.preventDefault()}
    >
        

      <i
        className="fa-solid fa-pen-to-square text-dark1 dark:text-light1"
        
        onClick={() => setEdit(true)}
        />
      <i
        className="fa-solid fa-trash"
        style={{ color: "#ff0000" }}
        onClick={(e) => {
          e.preventDefault();
          delet(post._id);
        }}
        />
        

      {Edit && (
        <form
          className="fixed inset-0 dark:bg-dark1 bg-light1 z-50  shadow-md shadow-dark1 dark:shadow-light1 "
          onSubmit={handleUpdateData}
        >
          <div className="heading text-center font-bold text-2xl m-5 text-dark1 dark:text-light1">
            Update Post
          </div>
          <div className="editor mx-auto w-10/12 flex flex-col text-gray-800 border border-gray-300 p-4 shadow-lg max-w-2xl">
            <div className="flex gap-3 items-center p-3"></div>

            <input
              id="filee"
              onClick={(e)=>e.stopPropagation()}
              onChange={handleChange}
              className="title hidden bg-gray-100 border border-gray-300 p-2 mb-4 outline-none"
              spellCheck="false"
              placeholder="Title"
              type="file"
            />
            <textarea
              value={body}
              onChange={(e) => {
                setBody(e.target.value);
              }}
              className="description dark:bg-[#1e2939] text-dark1 dark:text-light1 sec p-3 h-60 border border-gray-300 outline-none"
              spellCheck="false"
              placeholder="Describe everything about this post here"
            />

            {/* buttons */}
            <div className="buttons flex justify-between my-4">
              <label htmlFor="filee" onClick={(e)=>e.stopPropagation()} >
                {" "}
                <svg
                  className="mr-2 cursor-pointer  text-dark1 dark:text-light1 border rounded-full p-1 h-7"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                  />
                </svg>
              </label>

              <div className="flex gap-3">
                <button
                onClick={(e)=>e.stopPropagation()}
                  type="submit"
                  className="btn border rounded-xl  p-1 px-4 font-semibold cursor-pointer dark:text-dark1 text-light1 bg-dark1 dark:bg-light1 ms-auto"
                >
                  Update
                </button>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    setEdit(false);
                  }}
                  className="btn border rounded-xl border-red-800 p-1 px-4 font-semibold cursor-pointer text-dark1 dark:text-light1 ml-2 bg-red-800 ms-auto"
                >
                  Cancle
                </button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
