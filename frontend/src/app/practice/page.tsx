"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";

async function createPost(post: { title: string; body: string }) {
  const result = await axios.post("https://jsonplaceholder.typicode.com/posts");
  return result.data;
}

export default function Post({ title, body }: { title: string; body: string }) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createPost,

    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["posts"] }),
  });

  return (
    <div>
      <button
        onClick={() =>
          mutation.mutate({
            title: "helllo all",
            body: "This is my first post",
          })
        }
      >
        {mutation.isPending ? "Adding post.." : "Add"}
      </button>

      <p>{mutation.isError && "Something went wrong in adding post"}</p>
      <p>{mutation.isSuccess && "Post created"}</p>
    </div>
  );
}
