"use client";

import {
  useAddTodoMutation,
  useDeleteTodoMutation,
  useEditTodoMutation,
  useGetTodoQuery,
} from "@/api/todo.api";

import { IData } from "@/types/type";
import { useState } from "react";

export default function Page() {
  const { data, isLoading } = useGetTodoQuery();

  const [deleteTodo] = useDeleteTodoMutation();
  const [addTodo] = useAddTodoMutation();
  const [editTodo] = useEditTodoMutation();

  const [idx, setIdx] = useState<string | null>(null);

  const [img, setImg] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  async function handleAdd() {
    const newUser = {
      avatar: img,
      name,
      description,
    };

    if (idx) {
      await editTodo({
        id: idx,
        updatedUser: newUser,
      });
    } else {
      await addTodo(newUser);
    }

    setImg("");
    setName("");
    setDescription("");
    setIdx(null);
  }

  if (isLoading) return <h1>Loading...</h1>;

  return (
    <div>
      <div className="mb-[20px]">
        <input value={img} onChange={(e) => setImg(e.target.value)} className="w-[200px] p-[8px] border m-[4px] rounded-[7px]" placeholder="Img" type="text" />
        <input value={name} onChange={(e) => setName(e.target.value)} className="w-[200px] p-[8px] border m-[4px] rounded-[7px]" placeholder="Name" type="text" />
        <input value={description} onChange={(e) => setDescription(e.target.value)} className="w-[200px] p-[8px] border m-[4px] rounded-[7px]" placeholder="Description" type="text" />

        <button onClick={handleAdd} className="p-2 w-[100px] border rounded-[7px] bg-blue-500 text-white">
          {idx ? "Save" : "Add"}
        </button>
      </div>

      <div className="flex flex-wrap gap-[20px]">
        {data?.map((e: IData) => (
          <div key={e.id} className="border w-[200px] text-center p-[30px] rounded-2xl">
            <img src={e.avatar} className="w-[100px] h-[100px] m-auto rounded-[50%]" alt="" />

            <p>{e.name}</p>
            <p>{e.description}</p>

            <div className="flex justify-center gap-[8px] mt-[10px]">
              <button onClick={() => deleteTodo(e.id)} className="border p-1 rounded-[7px] bg-red-600 text-white">
                delete
              </button>

              <button
                onClick={() => {
                  setImg(e.avatar);
                  setName(e.name);
                  setDescription(e.description);
                  setIdx(e.id);
                }}
                className="p-1 border rounded-[7px] bg-blue-500 text-white"
              >
                Edit
              </button>

              <button className="p-1 border rounded-[7px] bg-amber-500 text-white">
                Info
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}