import type { InputHTMLAttributes } from "react";

function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className="border border-slate-300 outline-slate-400 px-4 py-2 rounded-md bg-white text-slate-800 w-full"
      {...props}
    />
  );
}

export default Input;