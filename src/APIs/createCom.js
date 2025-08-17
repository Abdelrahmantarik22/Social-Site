

import axios from "axios";

export async function createComm({ content, post }) {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/comments",
      {
        content,
        post,
      },
      {
        headers: {
          token: localStorage.getItem("login"),
        },
      }
    );

    return data;
  } 

